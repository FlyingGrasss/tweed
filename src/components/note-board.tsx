"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/cn";
import { Tape } from "./decorations";
import { NoteCard, formatNoteDate } from "./note-card";
import type { NoteWallItem } from "./note-card";
import { PixelHeading } from "./pixel-heading";

const NAME_MAX = 40;
const BODY_MIN = 2;
const BODY_MAX = 240;
const LINK_PATTERN = /(https?:\/\/|www\.)/i;

const NAME_LENGTH_MESSAGE = "İsim en fazla 40 karakter olabilir.";
const BODY_LENGTH_MESSAGE = "Notun en az 2, en fazla 240 karakter olmalı.";
const BODY_LINK_MESSAGE = "Notta bağlantı (link) paylaşılamaz.";
const UNAVAILABLE_MESSAGE =
  "Pano şu an geçici olarak kullanılamıyor. Lütfen biraz sonra tekrar dene.";
const NETWORK_ERROR_MESSAGE =
  "Bağlantı kurulamadı. Lütfen internet bağlantını kontrol edip tekrar dene.";
const GENERIC_ERROR_MESSAGE = "Not gönderilemedi. Lütfen tekrar dene.";
const SUCCESS_MESSAGE = "Notun panoya eklendi. Teşekkürler!";
const DEFAULT_RETRY_AFTER_SECONDS = 60;

interface FieldErrors {
  name?: string;
  body?: string;
  form?: string;
}

type FocusTarget = "name" | "body" | "summary";

interface FocusRequest {
  target: FocusTarget;
  nonce: number;
}

export interface NoteBoardProps {
  initialNotes: NoteWallItem[];
  storeUnavailable?: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateNoteForm(
  nameValue: string,
  bodyValue: string,
): { ok: true; name: string; body: string } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const name = nameValue.trim();
  const body = bodyValue.trim();
  if (name.length > NAME_MAX) errors.name = NAME_LENGTH_MESSAGE;
  if (body.length < BODY_MIN || body.length > BODY_MAX) {
    errors.body = BODY_LENGTH_MESSAGE;
  } else if (LINK_PATTERN.test(body)) {
    errors.body = BODY_LINK_MESSAGE;
  }
  if (errors.name || errors.body) return { ok: false, errors };
  return { ok: true, name, body };
}

function extractCreatedNote(
  payload: unknown,
): { id: string; name: string; body: string; createdAt: string } | null {
  if (!isRecord(payload) || !isRecord(payload.note)) return null;
  const { id, name, body, createdAt } = payload.note;
  if (
    typeof id !== "string" ||
    typeof name !== "string" ||
    typeof body !== "string" ||
    typeof createdAt !== "string"
  ) {
    return null;
  }
  return { id, name, body, createdAt };
}

function parseRetryAfterSeconds(headerValue: string | null, bodyValue: unknown): number {
  const headerSeconds = headerValue !== null ? Number(headerValue.trim()) : Number.NaN;
  if (Number.isFinite(headerSeconds) && headerSeconds > 0) {
    return Math.min(3600, Math.max(1, Math.ceil(headerSeconds)));
  }
  if (typeof bodyValue === "number" && Number.isFinite(bodyValue) && bodyValue > 0) {
    return Math.min(3600, Math.max(1, Math.ceil(bodyValue)));
  }
  return DEFAULT_RETRY_AFTER_SECONDS;
}

function describeWait(seconds: number): string {
  if (seconds >= 60) {
    const minutes = Math.ceil(seconds / 60);
    return `${minutes} dakika`;
  }
  return `${seconds} saniye`;
}

export function NoteBoard({ initialNotes, storeUnavailable = false }: NoteBoardProps) {
  const router = useRouter();
  const [localNotes, setLocalNotes] = useState<NoteWallItem[]>([]);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [successMessage, setSuccessMessage] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);
  const [focusRequest, setFocusRequest] = useState<FocusRequest | null>(null);

  const inFlightRef = useRef(false);
  const focusNonceRef = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  // 429 yanıtındaki Retry-After süresince gönderimi kapalı tut.
  useEffect(() => {
    if (cooldownUntil <= 0) return;
    const intervalId = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000));
      setCooldownRemaining(remaining);
      if (remaining <= 0) window.clearInterval(intervalId);
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [cooldownUntil]);

  // Hata sonrası odağı ilk geçersiz alana ya da hata özetine taşı.
  useEffect(() => {
    if (!focusRequest) return;
    if (focusRequest.target === "name") {
      nameRef.current?.focus();
    } else if (focusRequest.target === "body") {
      bodyRef.current?.focus();
    } else {
      summaryRef.current?.focus();
    }
  }, [focusRequest]);

  function requestFocus(target: FocusTarget) {
    focusNonceRef.current += 1;
    setFocusRequest({ target, nonce: focusNonceRef.current });
  }

  function handleFailure(status: number, retryAfterHeader: string | null, payload: unknown) {
    const data = isRecord(payload) ? payload : {};
    const serverMessage = typeof data.message === "string" ? data.message : "";

    if (status === 422) {
      const rawErrors = isRecord(data.errors) ? data.errors : {};
      const fieldErrors: FieldErrors = {};
      if (typeof rawErrors.name === "string") fieldErrors.name = rawErrors.name;
      if (typeof rawErrors.body === "string") fieldErrors.body = rawErrors.body;
      if (fieldErrors.name || fieldErrors.body) {
        setErrors(fieldErrors);
        requestFocus(fieldErrors.name ? "name" : "body");
        return;
      }
      setErrors({ form: serverMessage || BODY_LENGTH_MESSAGE });
      requestFocus("summary");
      return;
    }

    if (status === 429) {
      const retryAfterSeconds = parseRetryAfterSeconds(
        retryAfterHeader,
        data.retryAfterSeconds,
      );
      setCooldownUntil(Date.now() + retryAfterSeconds * 1000);
      setCooldownRemaining(retryAfterSeconds);
      setErrors({
        form: `Çok hızlı gönderiyorsun. Lütfen ${describeWait(retryAfterSeconds)} sonra tekrar dene.`,
      });
      requestFocus("summary");
      return;
    }

    if (status === 503) {
      setErrors({ form: UNAVAILABLE_MESSAGE });
      requestFocus("summary");
      return;
    }

    if (status === 413) {
      setErrors({ form: BODY_LENGTH_MESSAGE });
      requestFocus("summary");
      return;
    }

    setErrors({ form: serverMessage || GENERIC_ERROR_MESSAGE });
    requestFocus("summary");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlightRef.current) return;
    if (cooldownRemaining > 0) return;

    setSuccessMessage("");
    const validation = validateNoteForm(name, body);
    if (!validation.ok) {
      setErrors(validation.errors);
      requestFocus(validation.errors.name ? "name" : "body");
      return;
    }

    setErrors({});
    inFlightRef.current = true;
    setIsPending(true);
    const honeypotValue = honeypotRef.current?.value ?? "";

    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: validation.name,
          body: validation.body,
          website: honeypotValue,
        }),
      });
      const payload: unknown = await response.json().catch(() => null);

      if (response.ok) {
        const created = extractCreatedNote(payload);
        if (created) {
          const item: NoteWallItem = {
            ...created,
            dateLabel: formatNoteDate(created.createdAt),
          };
          setLocalNotes((current) => [
            item,
            ...current.filter((note) => note.id !== item.id),
          ]);
        }
        setName("");
        setBody("");
        if (honeypotRef.current) honeypotRef.current.value = "";
        setCooldownUntil(0);
        setCooldownRemaining(0);
        setErrors({});
        setFocusRequest(null);
        setSuccessMessage(SUCCESS_MESSAGE);
        router.refresh();
        return;
      }

      handleFailure(response.status, response.headers.get("Retry-After"), payload);
    } catch {
      setErrors({ form: NETWORK_ERROR_MESSAGE });
      requestFocus("summary");
    } finally {
      inFlightRef.current = false;
      setIsPending(false);
    }
  }

  function handleNameChange(value: string) {
    setName(value);
    if (errors.name) setErrors((current) => ({ ...current, name: undefined }));
    if (successMessage) setSuccessMessage("");
  }

  function handleBodyChange(value: string) {
    setBody(value);
    if (errors.body) setErrors((current) => ({ ...current, body: undefined }));
    if (successMessage) setSuccessMessage("");
  }

  const serverIds = new Set(initialNotes.map((note) => note.id));
  const wallNotes = [
    ...localNotes.filter((note) => !serverIds.has(note.id)),
    ...initialNotes,
  ];
  const isSubmitDisabled = isPending || cooldownRemaining > 0;
  const bodyLength = body.length;

  const nameDescribedBy = cn("note-name-help", errors.name ? "note-name-error" : undefined);
  const bodyDescribedBy = cn("note-body-help", errors.body ? "note-body-error" : undefined);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
      <aside
        aria-labelledby="not-form-baslik"
        className="relative rounded-xl border border-pink-300/25 bg-maroon-900/85 p-6 shadow-[var(--shadow-tile)] sm:p-7"
      >
        <PixelHeading
          as="h2"
          id="not-form-baslik"
          size="md"
          accent="kısa bir not yeter"
        >
          Bir not bırak
        </PixelHeading>
        <p className="mt-4 text-[1rem] leading-relaxed text-cream-dim">
          Kimliğin gizli kalır; istersen imzasız da bırakabilirsin. Notun panoda
          herkesin görebileceği şekilde yayımlanır.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
          {errors.form ? (
            <div
              ref={summaryRef}
              role="alert"
              tabIndex={-1}
              className="rounded-lg border border-pink-200/60 bg-maroon-950/70 px-4 py-3 font-serif text-[0.98rem] leading-snug font-semibold text-pink-100"
            >
              {errors.form}
            </div>
          ) : null}

          <div>
            <label
              htmlFor="note-name"
              className="flex flex-wrap items-baseline gap-x-2 font-serif text-[0.95rem] font-bold tracking-[0.12em] text-pink-200 uppercase"
            >
              İsmin
              <span className="text-[0.82rem] font-semibold tracking-[0.04em] text-pink-200/70 normal-case">
                (isteğe bağlı)
              </span>
            </label>
            <input
              ref={nameRef}
              id="note-name"
              name="name"
              type="text"
              maxLength={NAME_MAX}
              value={name}
              onChange={(event) => handleNameChange(event.target.value)}
              placeholder="İsimsiz"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={nameDescribedBy}
              className="mt-2 w-full rounded-lg border border-pink-200/30 bg-maroon-950/70 px-3.5 py-2.5 font-serif text-base leading-snug text-cream placeholder:text-cream/55 focus:border-pink-200/70 aria-invalid:border-pink-300"
            />
            <p id="note-name-help" className="mt-1.5 text-sm leading-snug text-cream/75">
              Boş bırakırsan “İsimsiz” imzasıyla yayımlanır.
            </p>
            {errors.name ? (
              <p
                id="note-name-error"
                className="mt-1.5 font-serif text-sm font-semibold text-pink-200"
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-3">
              <label
                htmlFor="note-body"
                className="font-serif text-[0.95rem] font-bold tracking-[0.12em] text-pink-200 uppercase"
              >
                Notun
              </label>
              <span className="font-serif text-sm font-semibold tracking-[0.06em] text-cream/80">
                <span aria-live="polite" aria-atomic="true">{`${bodyLength}/240`}</span>
              </span>
            </div>
            <p id="note-body-help" className="mt-1.5 text-sm leading-snug text-cream/75">
              En az 2, en fazla 240 karakter. Bağlantı (link) paylaşılamaz.
            </p>
            <textarea
              ref={bodyRef}
              id="note-body"
              name="body"
              rows={4}
              maxLength={BODY_MAX}
              value={body}
              onChange={(event) => handleBodyChange(event.target.value)}
              placeholder="Panoya asmak istediğin kısa not…"
              aria-required="true"
              aria-invalid={errors.body ? true : undefined}
              aria-describedby={bodyDescribedBy}
              className="mt-2 min-h-28 w-full resize-y rounded-lg border border-pink-200/30 bg-maroon-950/70 px-3.5 py-2.5 font-serif text-base leading-relaxed text-cream placeholder:text-cream/55 focus:border-pink-200/70 aria-invalid:border-pink-300"
            />
            {errors.body ? (
              <p
                id="note-body-error"
                className="mt-1.5 font-serif text-sm font-semibold text-pink-200"
              >
                {errors.body}
              </p>
            ) : null}
          </div>

          {/* Bot tuzağı: insanlar için görünmez ve odaklanamaz; doldurulursa sessizce başarı dönülür. */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="note-website">Web sitesi (boş bırakın)</label>
            <input
              ref={honeypotRef}
              id="note-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              defaultValue=""
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitDisabled}
            aria-busy={isPending || undefined}
            className="btn btn-pink w-full disabled:opacity-60"
          >
            {isPending ? "Gönderiliyor…" : "Notu bırak"}
          </button>

          <div
            role="status"
            aria-live="polite"
            className={cn(
              successMessage &&
                "rounded-lg border border-pink-300/50 bg-pink-300/10 px-4 py-3 font-serif text-[0.98rem] leading-snug font-semibold text-pink-100",
            )}
          >
            {successMessage}
          </div>
        </form>
      </aside>

      <section aria-labelledby="pano-notlari-baslik">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-pink-300/20 pb-4">
          <PixelHeading as="h2" id="pano-notlari-baslik" size="md">
            Panodaki notlar
          </PixelHeading>
          <p className="font-serif text-sm font-semibold tracking-[0.12em] text-pink-300/85 uppercase">
            {wallNotes.length > 0 ? `${wallNotes.length} not` : "Henüz not yok"}
          </p>
        </div>

        {storeUnavailable ? (
          <p className="mt-6 rounded-lg border border-pink-200/40 bg-maroon-950/60 px-4 py-3 font-serif text-[0.98rem] leading-relaxed text-pink-100">
            Pano notları şu an yüklenemedi. Not bırakmayı deneyebilir ya da biraz
            sonra sayfayı yenileyebilirsin.
          </p>
        ) : null}

        {wallNotes.length > 0 ? (
          <ul
            aria-label="Panoya bırakılan notlar"
            className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2"
          >
            {wallNotes.map((note, index) => (
              <NoteCard key={note.id} note={note} index={index} />
            ))}
          </ul>
        ) : !storeUnavailable ? (
          <div className="relative mt-8 max-w-md">
            <div className="paper relative rotate-[-0.5deg] px-6 pt-9 pb-7 text-center text-maroon-950 shadow-[var(--shadow-card)]">
              <Tape className="absolute -top-3 left-1/2 w-20 -translate-x-1/2 -rotate-2" />
              <p className="font-script text-3xl leading-none text-maroon-700">
                Pano şimdilik boş
              </p>
              <p className="mt-3 font-serif text-[1.05rem] leading-relaxed text-maroon-900">
                İlk notu sen bırak: kısa bir selam, bir dize ya da aklına gelen
                bir cümle yeter.
              </p>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
