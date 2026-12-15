import { revalidatePath, revalidateTag } from "next/cache";
import {
  NOTES_CACHE_TAG,
  NOTES_MAX_BODY_BYTES,
  clampListLimit,
  createNote,
  listNotes,
  validateNoteInput,
} from "@/lib/notes";

/**
 * /api/notes — Pano API'si.
 *
 * GET  ?limit=   → 200 { notes: Note[] } (varsayılan 60, en fazla 100)
 * POST           → 201 { note: Note } | hata durumları (aşağıda)
 *
 * POST güvenlik sırası: içerik türü (415) → gövde boyutu (413, ayrıştırmadan
 * önce) → JSON ayrıştırma (400) → honeypot (sessiz 201) → saf doğrulama (422)
 * → IP başına kayan pencere hız sınırı (429 + Retry-After) → Supabase insert
 * (validasyon 422 / DB hız tetikleyicisi 429 / erişilemezlik 503) → başarılı
 * yazma sonrası on-demand revalidation → 201.
 *
 * Notlar: Hız sınırı tek sunucu örneğinin belleğinde tutulur (sunucusuz
 * ortamlarda örnek başına en iyi çaba); küresel 12 not/dk koruması ayrıca
 * veritabanı tetikleyicisindedir.
 */

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
} as const;

const RATE_LIMIT_MAX = 4;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_PRUNE_THRESHOLD = 500;
const RATE_LIMIT_MAX_BUCKETS = 5000;
const DB_RATE_LIMIT_RETRY_AFTER_SECONDS = 60;

const UNAVAILABLE_MESSAGE =
  "Pano şu an geçici olarak kullanılamıyor. Lütfen biraz sonra tekrar dene.";
const VALIDATION_REJECTED_MESSAGE =
  "Notun kurallara uymuyor. Lütfen bağlantı olmadan, 2–240 karakter arasında yaz.";
const PAYLOAD_TOO_LARGE_MESSAGE = "Not çok uzun. En fazla 240 karakter yazabilirsin.";
const INVALID_JSON_MESSAGE = "İstek gövdesi geçerli bir JSON nesnesi değil.";
const UNSUPPORTED_MEDIA_TYPE_MESSAGE = "İstek application/json biçiminde olmalı.";

const IP_TOKEN_PATTERN = /^[0-9a-fA-F:.]{2,64}$/;

type RateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterSeconds: number };

const rateLimitBuckets = new Map<string, number[]>();

function jsonResponse(
  body: unknown,
  status: number,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...NO_STORE_HEADERS,
      ...extraHeaders,
    },
  });
}

function logRouteFailure(event: string, error: unknown, requestId: string): void {
  const errorName =
    error instanceof Error && /^[A-Za-z0-9_]{1,40}$/.test(error.name)
      ? error.name
      : "UnknownError";
  console.error(
    JSON.stringify({
      level: "error",
      app: "tweed",
      scope: "api-notes",
      event,
      requestId,
      errorName,
    }),
  );
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function buildWaitMessage(seconds: number): string {
  if (seconds >= 60) {
    const minutes = Math.max(1, Math.ceil(seconds / 60));
    return `Çok hızlı gönderiyorsun. Lütfen ${minutes} dakika sonra tekrar dene.`;
  }
  return `Çok hızlı gönderiyorsun. Lütfen ${seconds} saniye sonra tekrar dene.`;
}

function extractClientIp(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim() ?? "";
    if (IP_TOKEN_PATTERN.test(first)) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim() ?? "";
  if (IP_TOKEN_PATTERN.test(realIp)) return realIp;
  const cfIp = request.headers.get("cf-connecting-ip")?.trim() ?? "";
  if (IP_TOKEN_PATTERN.test(cfIp)) return cfIp;
  return null;
}

function buildRateLimitKey(request: Request): string {
  const env = process.env.NODE_ENV ?? "unknown";
  const ip = extractClientIp(request);
  // IP türetilemezse isteğe özel rastgele kova kullanılır; ortak yedek kova yoktur.
  const actor = ip ?? `unknown-${crypto.randomUUID()}`;
  return `tweed:${env}:api:notes:create:${actor}`;
}

function pruneRateLimitBuckets(now: number): void {
  if (rateLimitBuckets.size < RATE_LIMIT_PRUNE_THRESHOLD) return;
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  for (const [key, timestamps] of rateLimitBuckets) {
    const fresh = timestamps.filter((timestamp) => timestamp > cutoff);
    if (fresh.length === 0) {
      rateLimitBuckets.delete(key);
    } else {
      rateLimitBuckets.set(key, fresh);
    }
  }
  // Bellek koruması: hâlâ aşırı büyüdüyse en eski kovaları düşür.
  while (rateLimitBuckets.size > RATE_LIMIT_MAX_BUCKETS) {
    const oldestKey = rateLimitBuckets.keys().next().value;
    if (typeof oldestKey !== "string") break;
    rateLimitBuckets.delete(oldestKey);
  }
}

function consumeRateLimit(bucketKey: string, now: number): RateLimitResult {
  pruneRateLimitBuckets(now);
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (rateLimitBuckets.get(bucketKey) ?? []).filter(
    (timestamp) => timestamp > cutoff,
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitBuckets.set(bucketKey, timestamps);
    const oldest = timestamps[0] ?? now;
    const retryAfterMs = Math.max(1000, oldest + RATE_LIMIT_WINDOW_MS - now);
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)),
    };
  }
  timestamps.push(now);
  rateLimitBuckets.set(bucketKey, timestamps);
  return { allowed: true };
}

function contentLengthExceeds(request: Request, maxBytes: number): boolean {
  const raw = request.headers.get("content-length");
  if (!raw) return false;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > maxBytes;
}

type BodyReadResult =
  | { ok: true; text: string }
  | { ok: false; reason: "too_large" | "unreadable" };

/** Gövdeyi ayrıştırmadan önce bayt sınırıyla okur (chunked isteklerde de korur). */
async function readBodyTextWithLimit(
  request: Request,
  maxBytes: number,
): Promise<BodyReadResult> {
  if (!request.body) return { ok: true, text: "" };
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return { ok: false, reason: "too_large" };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, reason: "unreadable" };
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true, text: new TextDecoder("utf-8").decode(merged) };
}

function buildDecoyNote(input: Record<string, unknown>) {
  const rawName = typeof input.name === "string" ? input.name.trim() : "";
  const rawBody = typeof input.body === "string" ? input.body.trim() : "";
  return {
    id: crypto.randomUUID(),
    name: (rawName || "İsimsiz").slice(0, 40),
    body: rawBody.slice(0, 240),
    createdAt: new Date().toISOString(),
  };
}

export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const limit = clampListLimit(url.searchParams.get("limit"));
    const result = await listNotes(limit);
    if (!result.ok) {
      return jsonResponse(
        { error: "unavailable", message: UNAVAILABLE_MESSAGE },
        503,
      );
    }
    return jsonResponse({ notes: result.notes }, 200);
  } catch (error) {
    logRouteFailure("list_unexpected", error, crypto.randomUUID());
    return jsonResponse(
      {
        error: "server_error",
        message: "Notlar şu an getirilemedi. Lütfen tekrar dene.",
      },
      500,
    );
  }
}

export async function POST(request: Request): Promise<Response> {
  const requestId = crypto.randomUUID();
  try {
    const contentType =
      (request.headers.get("content-type") ?? "").split(";")[0]?.trim().toLowerCase() ?? "";
    if (contentType !== "application/json") {
      return jsonResponse(
        { error: "unsupported_media_type", message: UNSUPPORTED_MEDIA_TYPE_MESSAGE },
        415,
      );
    }

    if (contentLengthExceeds(request, NOTES_MAX_BODY_BYTES)) {
      return jsonResponse(
        { error: "payload_too_large", message: PAYLOAD_TOO_LARGE_MESSAGE },
        413,
      );
    }

    const bodyRead = await readBodyTextWithLimit(request, NOTES_MAX_BODY_BYTES);
    if (!bodyRead.ok) {
      if (bodyRead.reason === "too_large") {
        return jsonResponse(
          { error: "payload_too_large", message: PAYLOAD_TOO_LARGE_MESSAGE },
          413,
        );
      }
      return jsonResponse(
        { error: "invalid_json", message: INVALID_JSON_MESSAGE },
        400,
      );
    }

    let parsed: unknown;
    try {
      parsed = bodyRead.text.trim().length > 0 ? JSON.parse(bodyRead.text) : null;
    } catch {
      return jsonResponse(
        { error: "invalid_json", message: INVALID_JSON_MESSAGE },
        400,
      );
    }
    if (!isPlainObject(parsed)) {
      return jsonResponse(
        { error: "invalid_json", message: INVALID_JSON_MESSAGE },
        400,
      );
    }

    // Honeypot doluysa bot olduğu varsayılır: yazma yok, sahte başarı dönülür.
    const honeypot = parsed.website;
    if (typeof honeypot === "string" && honeypot.trim().length > 0) {
      return jsonResponse({ note: buildDecoyNote(parsed) }, 201);
    }

    const validation = validateNoteInput(parsed);
    if (!validation.ok) {
      return jsonResponse(
        {
          error: "validation_failed",
          message: "Notun kurallara uymuyor. Lütfen işaretli alanları düzelt.",
          errors: validation.errors,
        },
        422,
      );
    }

    const now = Date.now();
    const rateLimit = consumeRateLimit(buildRateLimitKey(request), now);
    if (!rateLimit.allowed) {
      return jsonResponse(
        {
          error: "rate_limited",
          message: buildWaitMessage(rateLimit.retryAfterSeconds),
          retryAfterSeconds: rateLimit.retryAfterSeconds,
        },
        429,
        { "Retry-After": String(rateLimit.retryAfterSeconds) },
      );
    }

    const outcome = await createNote(validation.value);
    if (outcome.status === "validationRejected") {
      return jsonResponse(
        {
          error: "validation_failed",
          message: VALIDATION_REJECTED_MESSAGE,
          errors: { body: VALIDATION_REJECTED_MESSAGE },
        },
        422,
      );
    }
    if (outcome.status === "rateLimited") {
      return jsonResponse(
        {
          error: "rate_limited",
          message: buildWaitMessage(DB_RATE_LIMIT_RETRY_AFTER_SECONDS),
          retryAfterSeconds: DB_RATE_LIMIT_RETRY_AFTER_SECONDS,
        },
        429,
        { "Retry-After": String(DB_RATE_LIMIT_RETRY_AFTER_SECONDS) },
      );
    }
    if (outcome.status === "unavailable") {
      return jsonResponse(
        { error: "unavailable", message: UNAVAILABLE_MESSAGE },
        503,
      );
    }

    // DB commit'i başarıyla tamamlandı; statik /pano sayfasını ve veri
    // önbelleğini geçersiz kıl. Geçersizleştirme hatası yanıtı 201'den çevirmez.
    try {
      revalidateTag(NOTES_CACHE_TAG, { expire: 0 });
      revalidatePath("/pano");
    } catch (error) {
      logRouteFailure("revalidate_failed", error, requestId);
    }

    return jsonResponse({ note: outcome.note }, 201);
  } catch (error) {
    logRouteFailure("create_unexpected", error, requestId);
    return jsonResponse(
      {
        error: "server_error",
        message: "Beklenmeyen bir hata oluştu. Lütfen tekrar dene.",
      },
      500,
    );
  }
}
