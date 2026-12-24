import { cacheLife, cacheTag } from "next/cache";
import { Pool, type QueryResultRow } from "pg";

/**
 * TWEED Pano ("tweed_notes") veri katmanı.
 *
 * Bu modül yalnızca sunucu tarafında (Server Component ve Route Handler)
 * kullanılmak üzere tasarlanmıştır; `DATABASE_URL` yalnızca sunucudaki
 * ortam değişkeninden okunur ve istemci paketine girmemelidir. Projede
 * `server-only` paketi kurulu olmadığından bu kural yalnızca bu modülün
 * yalnız sunucu modüllerinden içe aktarılmasıyla korunur.
 *
 * Depolama: TWEED'in kendi Supabase projesindeki `public.tweed_notes` tablosu.
 * Şema, RLS ve tetikleyici tanımları `supabase/tweed_notes.sql` içindedir.
 * Supabase "Data API" (PostgREST) bu projede kapalı olduğundan bağlantı
 * doğrudan Postgres'e (transaction pooler, 6543) `pg` Pool ile yapılır.
 * CHECK kısıtları ve `rate_limited` tetikleyicisi DB tarafında ayrıca uygulanır.
 * İstemciye asla ham veritabanı hata metni döndürülmez.
 */

export const NOTE_NAME_MAX = 40;
export const NOTE_BODY_MIN = 2;
export const NOTE_BODY_MAX = 240;
export const NOTE_DEFAULT_NAME = "İsimsiz";
export const NOTES_LIST_DEFAULT_LIMIT = 60;
export const NOTES_LIST_MAX_LIMIT = 100;
export const NOTES_MAX_BODY_BYTES = 2048;
export const NOTES_CACHE_TAG = "tweed-notes";

const DB_TIMEOUT_MS = 6000;
const DB_POOL_MAX = 3;
const LINK_PATTERN = /(https?:\/\/|www\.)/i;
const SAFE_CODE_PATTERN = /^[A-Za-z0-9_]{1,24}$/;

export const NOTE_ERROR_MESSAGES = {
  bodyLength: "Notun en az 2, en fazla 240 karakter olmalı.",
  bodyLink: "Notta bağlantı (link) paylaşılamaz.",
  nameLength: "İsim en fazla 40 karakter olabilir.",
} as const;

/** Veritabanı satırından eşlenmiş, istemciye döndürülebilir not. */
export interface Note {
  id: string;
  name: string;
  body: string;
  /** ISO 8601 (UTC) zaman damgası. Görüntüleme etiketi sunucuda biçimlenir. */
  createdAt: string;
}

export type NoteField = "name" | "body";
export type NoteFieldErrors = Partial<Record<NoteField, string>>;

export type NoteValidationResult =
  | { ok: true; value: { name: string; body: string } }
  | { ok: false; errors: NoteFieldErrors };

export type ListNotesResult =
  | { ok: true; notes: Note[] }
  | { ok: false; reason: "unavailable" };

export type CreateNoteOutcome =
  | { status: "created"; note: Note }
  | { status: "validationRejected" }
  | { status: "rateLimited" }
  | { status: "unavailable" };

/**
 * Saf doğrulama: HTTP isteğinden bağımsız, yan etkisiz.
 * - İsim isteğe bağlıdır; kırpılır, boşsa "İsimsiz" olur, en fazla 40 karakter.
 * - Not kırpılır; 2–240 karakter olmalı ve bağlantı (http://, https://, www.) içermemelidir.
 * DB tarafındaki CHECK kısıtları aynı kuralları ayrıca uygular.
 */
export function validateNoteInput(input: unknown): NoteValidationResult {
  const record =
    input !== null && typeof input === "object" && !Array.isArray(input)
      ? (input as Record<string, unknown>)
      : {};
  const errors: NoteFieldErrors = {};

  let name: string = NOTE_DEFAULT_NAME;
  if (record.name !== undefined && record.name !== null) {
    if (typeof record.name !== "string") {
      errors.name = NOTE_ERROR_MESSAGES.nameLength;
    } else {
      const trimmedName = record.name.trim();
      if (trimmedName.length > NOTE_NAME_MAX) {
        errors.name = NOTE_ERROR_MESSAGES.nameLength;
      } else if (trimmedName.length > 0) {
        name = trimmedName;
      }
    }
  }

  let body = "";
  if (typeof record.body !== "string") {
    errors.body = NOTE_ERROR_MESSAGES.bodyLength;
  } else {
    body = record.body.trim();
    if (body.length < NOTE_BODY_MIN || body.length > NOTE_BODY_MAX) {
      errors.body = NOTE_ERROR_MESSAGES.bodyLength;
    } else if (LINK_PATTERN.test(body)) {
      errors.body = NOTE_ERROR_MESSAGES.bodyLink;
    }
  }

  if (errors.name || errors.body) {
    return { ok: false, errors };
  }
  return { ok: true, value: { name, body } };
}

/** `?limit=` değerini 1–100 aralığına kırpar; geçersiz/boş değerde varsayılan 60. */
export function clampListLimit(raw: string | number | null | undefined): number {
  const parsed =
    typeof raw === "number"
      ? raw
      : typeof raw === "string" && raw.trim() !== ""
        ? Number(raw)
        : Number.NaN;
  if (!Number.isFinite(parsed)) return NOTES_LIST_DEFAULT_LIMIT;
  const whole = Math.trunc(parsed);
  if (whole < 1) return 1;
  if (whole > NOTES_LIST_MAX_LIMIT) return NOTES_LIST_MAX_LIMIT;
  return whole;
}

/* -------------------------------------------------------------------------- */
/* Postgres bağlantı havuzu (yalnız sunucu; HMR ve serverless için yeniden kullanılır) */
/* -------------------------------------------------------------------------- */

const POOL_GLOBAL_KEY = Symbol.for("tweed.pgPool.v1");
const POOL_ERROR_HANDLER_KEY = Symbol.for("tweed.pgPoolErrorHandler.v1");

function readDatabaseUrl(): string | null {
  const raw = process.env.DATABASE_URL?.trim();
  return raw ? raw : null;
}

function buildPoolConfig(rawUrl: string): {
  connectionString: string;
  ssl: { rejectUnauthorized: boolean };
  max: number;
  idleTimeoutMillis: number;
  connectionTimeoutMillis: number;
  query_timeout: number;
  allowExitOnIdle: boolean;
} {
  const url = new URL(rawUrl);
  // `pg` bilinmeyen başlangıç parametrelerini sunucuya gönderir; Supabase
  // bağlantı dizesindeki `pgbouncer=true` parametresi pooler tarafından
  // reddedilebildiği için kaldırılır. TLS ayrıca `ssl` seçeneğiyle verilir.
  url.searchParams.delete("pgbouncer");
  return {
    connectionString: url.toString(),
    ssl: { rejectUnauthorized: false },
    max: DB_POOL_MAX,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: DB_TIMEOUT_MS,
    query_timeout: DB_TIMEOUT_MS,
    allowExitOnIdle: true,
  };
}

function getPool(): Pool | null {
  const databaseUrl = readDatabaseUrl();
  if (!databaseUrl) return null;

  const holder = globalThis as unknown as Record<symbol, Pool | undefined>;
  const existing = holder[POOL_GLOBAL_KEY];
  if (existing) return existing;

  let pool: Pool;
  try {
    pool = new Pool(buildPoolConfig(databaseUrl));
  } catch {
    logStoreFailure("store_unavailable", {
      operation: "connect",
      reason: "invalid_connection_string",
    });
    return null;
  }

  const handlers = globalThis as unknown as Record<symbol, boolean | undefined>;
  if (!handlers[POOL_ERROR_HANDLER_KEY]) {
    pool.on("error", (error) => {
      logStoreFailure("pool_error", { reason: sanitizeErrorCode(error) });
    });
    handlers[POOL_ERROR_HANDLER_KEY] = true;
  }

  holder[POOL_GLOBAL_KEY] = pool;
  return pool;
}

/** `/api/keepalive` için en küçük sorgu; veritabanına ulaşılamazsa hata fırlatır. */
export async function pingDatabase(): Promise<void> {
  const pool = getPool();
  if (!pool) throw new Error("database_unavailable");
  await pool.query("select 1");
}

function sanitizeErrorCode(error: unknown): string {
  const code = (error as { code?: unknown } | null)?.code;
  if (typeof code === "string" && SAFE_CODE_PATTERN.test(code)) return code;
  if (error instanceof Error && (error.name === "TimeoutError" || error.message.includes("timeout"))) {
    return "timeout";
  }
  return "unknown";
}

/** Tek satırlık, yapılandırılmış sunucu logu; gizli veri veya istemci içeriği içermez. */
function logStoreFailure(event: string, fields: Record<string, string | number | undefined>): void {
  const entry: Record<string, string | number> = {
    level: "error",
    app: "tweed",
    scope: "notes-store",
    event,
  };
  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined) entry[key] = value;
  }
  console.error(JSON.stringify(entry));
}

function mapRowToNote(row: unknown): Note | null {
  if (row === null || typeof row !== "object") return null;
  const record = row as Record<string, unknown>;
  const { id, name, body, created_at: createdAt } = record;
  if (typeof id !== "string" || id.length === 0) return null;
  if (typeof body !== "string") return null;
  let createdAtIso: string | null = null;
  if (createdAt instanceof Date) {
    if (!Number.isNaN(createdAt.getTime())) createdAtIso = createdAt.toISOString();
  } else if (typeof createdAt === "string" && createdAt.length > 0) {
    const parsedDate = new Date(createdAt);
    createdAtIso = Number.isNaN(parsedDate.getTime()) ? createdAt : parsedDate.toISOString();
  }
  if (!createdAtIso) return null;
  const cleanName = typeof name === "string" ? name.trim() : "";
  return {
    id,
    name: cleanName.length > 0 ? cleanName : NOTE_DEFAULT_NAME,
    body,
    createdAt: createdAtIso,
  };
}

/**
 * Veritabanı hata kodunu uygulama sonucuna eşler.
 * - `23514` (CHECK), `23502` (NOT NULL), `23503`/`22P02` → validationRejected
 * - `P0001` / `rate_limited` (DB tetikleyicisi) → rateLimited
 * - Diğer her şey (ağ, zaman aşımı, yetki yapılandırması) → unavailable
 */
function mapDatabaseError(error: unknown): "validationRejected" | "rateLimited" | "unavailable" {
  const code = (error as { code?: unknown } | null)?.code;
  const message = error instanceof Error ? error.message : "";
  if (code === "23514" || code === "23502" || code === "22P02") return "validationRejected";
  if (code === "P0001" || /rate_limited/i.test(message)) return "rateLimited";
  return "unavailable";
}

/** En yeni notlardan başlayarak en fazla `limit` kayıt döndürür. */
export async function listNotes(
  limit: number = NOTES_LIST_DEFAULT_LIMIT,
): Promise<ListNotesResult> {
  const safeLimit = clampListLimit(limit);
  const pool = getPool();
  if (!pool) {
    logStoreFailure("store_unavailable", {
      operation: "list",
      reason: "config_missing",
    });
    return { ok: false, reason: "unavailable" };
  }

  try {
    const result = await pool.query<QueryResultRow>(
      "select id::text as id, name, body, created_at from public.tweed_notes order by created_at desc, id desc limit $1",
      [safeLimit],
    );
    const notes: Note[] = [];
    for (const row of result.rows) {
      const note = mapRowToNote(row);
      if (note) notes.push(note);
    }
    return { ok: true, notes };
  } catch (error) {
    logStoreFailure("store_query_failed", {
      operation: "list",
      reason: sanitizeErrorCode(error),
    });
    return { ok: false, reason: "unavailable" };
  }
}

/**
 * Yeni not ekler. Girdinin doğruluğu çağıran tarafından `validateNoteInput`
 * ile önceden kontrol edilmelidir; DB kısıtları yine de son savunma hattıdır.
 */
export async function createNote(input: {
  name: string;
  body: string;
}): Promise<CreateNoteOutcome> {
  const pool = getPool();
  if (!pool) {
    logStoreFailure("store_unavailable", {
      operation: "create",
      reason: "config_missing",
    });
    return { status: "unavailable" };
  }

  try {
    const result = await pool.query<QueryResultRow>(
      "insert into public.tweed_notes (name, body) values ($1, $2) returning id::text as id, name, body, created_at",
      [input.name, input.body],
    );
    const note = mapRowToNote(result.rows[0]);
    if (!note) {
      logStoreFailure("store_write_failed", {
        operation: "create",
        reason: "invalid_row",
      });
      return { status: "unavailable" };
    }
    return { status: "created", note };
  } catch (error) {
    const mapped = mapDatabaseError(error);
    if (mapped !== "unavailable") return { status: mapped };
    logStoreFailure("store_write_failed", {
      operation: "create",
      reason: sanitizeErrorCode(error),
    });
    return { status: "unavailable" };
  }
}

/**
 * Pano sayfası için önbelleklenmiş not listesi.
 *
 * `/pano` sayfası statik olarak prerender edilir (SSG). Güncellik modeli
 * zamanlayıcı değil, yazma sonrası on-demand geçersizleştirmedir: POST
 * `/api/notes` başarılı olduktan sonra `revalidateTag(NOTES_CACHE_TAG, { expire: 0 })`
 * ve `revalidatePath("/pano")` çağrılır. `cacheLife("max")` yalnızca güvenlik
 * ağıdır; Supabase erişilemezse fonksiyon hata fırlatmak yerine
 * `{ ok: false }` döndürür, böylece derleme bu yüzden kırılmaz.
 */
export async function getBoardNotes(): Promise<ListNotesResult> {
  "use cache";
  cacheTag(NOTES_CACHE_TAG);
  cacheLife("max");
  return listNotes(NOTES_LIST_DEFAULT_LIMIT);
}
