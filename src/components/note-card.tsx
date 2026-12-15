import { cn } from "@/lib/cn";
import { Tape } from "./decorations";

/**
 * Panoya asılan tek bir not kartı (krem kâğıt parçası + bant).
 * Hem sunucu bileşenleri hem de istemci adası tarafından kullanılabilen
 * saf sunum bileşenidir; "use client" içermez.
 */
export interface NoteWallItem {
  id: string;
  name: string;
  body: string;
  /** ISO 8601 zaman damgası (`<time dateTime>` için). */
  createdAt: string;
  /** Sunucuda tr-TR / Europe/Istanbul ile biçimlenmiş görüntüleme etiketi. */
  dateLabel: string;
}

const TURKISH_DATE_FORMATTER = new Intl.DateTimeFormat("tr-TR", {
  timeZone: "Europe/Istanbul",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

/**
 * Tarihi deterministik biçimde (sabit yerel ayar ve saat dilimi) biçimler.
 * Sunucu ve istemci aynı ISO değeri için aynı metni üretir; böylece
 * hydration uyuşmazlığı oluşmaz.
 */
export function formatNoteDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return TURKISH_DATE_FORMATTER.format(date);
}

const CARD_TILTS = [
  "rotate-[-0.6deg]",
  "rotate-[0.5deg]",
  "rotate-[0.9deg]",
  "rotate-[-0.4deg]",
  "rotate-[0.7deg]",
] as const;

const TAPE_TILTS = [
  "-rotate-2",
  "rotate-1",
  "rotate-2",
  "-rotate-1",
  "rotate-[1.5deg]",
] as const;

export interface NoteCardProps {
  note: NoteWallItem;
  /** Kartın hafif eğimini ve bant yönünü belirleyen sıra (deterministik). */
  index?: number;
}

export function NoteCard({ note, index = 0 }: NoteCardProps) {
  const cardTilt = CARD_TILTS[index % CARD_TILTS.length];
  const tapeTilt = TAPE_TILTS[index % TAPE_TILTS.length];
  const tapeTone = index % 3 === 1 ? "pink" : "cream";

  return (
    <li className="relative">
      <article
        className={cn(
          "paper relative flex h-full flex-col px-5 pt-8 pb-5 text-maroon-950 shadow-[var(--shadow-card)]",
          cardTilt,
        )}
      >
        <Tape
          tone={tapeTone}
          className={cn("absolute -top-3 left-1/2 w-20 -translate-x-1/2", tapeTilt)}
        />
        <p className="font-serif text-[1.08rem] leading-relaxed font-medium whitespace-pre-line text-maroon-950 [overflow-wrap:anywhere]">
          {note.body}
        </p>
        <footer className="mt-5 flex flex-wrap items-end justify-between gap-x-3 gap-y-1 border-t border-maroon-950/15 pt-3">
          <p className="font-script text-2xl leading-none text-maroon-700 [overflow-wrap:anywhere]">
            {note.name}
          </p>
          <time
            dateTime={note.createdAt}
            className="font-serif text-[0.68rem] font-semibold tracking-[0.16em] text-maroon-700 uppercase"
          >
            {note.dateLabel}
          </time>
        </footer>
      </article>
    </li>
  );
}
