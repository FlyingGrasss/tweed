import { cn } from "@/lib/cn";

const TR_MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
] as const;

/**
 * İçerikteki ISO tarih dizesini (YYYY-MM-DD) Türkçe uzun tarihe çevirir.
 * `new Date()` kullanmaz; saat diliminden ve derleme ortamından bağımsız,
 * her zaman aynı sonucu verir (statik ön üretim / cacheComponents uyumu).
 */
export function formatContentDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) {
    return isoDate;
  }

  const year = match[1];
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);

  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) {
    return isoDate;
  }

  return `${day} ${TR_MONTHS[monthIndex]} ${year}`;
}

export interface DateStampProps {
  /** ISO tarih (YYYY-MM-DD); içerik dosyalarından gelir. */
  date: string;
  /** Koyu zemin ("cream") ya da krem kâğıt ("maroon") üzerinde kullanım. */
  tone?: "cream" | "maroon";
  size?: "sm" | "md";
  className?: string;
}

/** Semantik `<time>` etiketiyle yerelleştirilmiş tarih damgası. */
export function DateStamp({ date, tone = "cream", size = "md", className }: DateStampProps) {
  return (
    <time
      dateTime={date}
      className={cn(
        "inline-block font-semibold uppercase",
        size === "md" ? "text-[0.72rem] tracking-[0.18em]" : "text-[0.62rem] tracking-[0.2em]",
        tone === "cream" ? "text-cream-dim/85" : "text-maroon-700",
        className,
      )}
    >
      {formatContentDate(date)}
    </time>
  );
}
