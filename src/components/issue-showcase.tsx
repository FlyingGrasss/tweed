import type { Issue } from "@/content/issues";
import { cn } from "@/lib/cn";
import { CoverArt } from "./cover-art";
import { DateStamp } from "./date-stamp";
import { Sparkle, Tape } from "./decorations";
import { PixelHeading } from "./pixel-heading";

export interface IssuePdfActionProps {
  issue: Issue;
  className?: string;
}

/**
 * Sayının PDF durumu:
 * - `pdfUrl` doluysa yeni sekmede açılan gerçek bir bağlantı,
 * - boşsa tıklanabilir gibi görünmeyen, etkileşimsiz "henüz yayında değil" notu.
 */
export function IssuePdfAction({ issue, className }: IssuePdfActionProps) {
  const pdfUrl = issue.pdfUrl.trim();

  if (pdfUrl) {
    return (
      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("btn btn-pink", className)}
      >
        Sayıyı PDF olarak oku
        <span aria-hidden="true">↗</span>
        <span className="sr-only"> (yeni sekmede açılır)</span>
      </a>
    );
  }

  return (
    <p
      className={cn(
        "flex max-w-sm items-start gap-3 border border-dashed border-pink-300/35 bg-maroon-950/35 px-4 py-3 text-left",
        className,
      )}
    >
      <Sparkle className="mt-1.5 h-2.5 w-2.5 shrink-0 text-pink-300/80" />
      <span>
        <span className="block text-[0.98rem] leading-snug font-semibold text-pink-100">
          PDF henüz yayında değil
        </span>
        <span className="mt-0.5 block text-[0.88rem] leading-snug text-cream-dim/80">
          {issue.numberLabel} yayına hazır olduğunda PDF bağlantısı burada yer alacak.
        </span>
      </span>
    </p>
  );
}

export interface CurrentIssueFeatureProps {
  issue: Issue;
}

/** /dergi sayfasındaki büyük güncel sayı sunumu. */
export function CurrentIssueFeature({ issue }: CurrentIssueFeatureProps) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
      <figure className="relative mx-auto w-full max-w-[270px] sm:max-w-[310px] lg:max-w-[340px]">
        <Tape
          tone="pink"
          className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 -rotate-2"
        />
        <div className="rotate-[-2deg] shadow-tile transition-transform duration-300 ease-out hover:rotate-0 motion-reduce:transition-none">
          <CoverArt
            variant={issue.coverVariant}
            title={`${issue.numberLabel} kapağı: ${issue.title}`}
          />
        </div>
      </figure>

      <div>
        <p className="eyebrow">Güncel sayı · {issue.season}</p>
        <PixelHeading
          as="h2"
          id="guncel-sayi-baslik"
          size="xl"
          accent={issue.title}
          className="mt-4"
        >
          {issue.numberLabel}
        </PixelHeading>

        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-pink-300/80 uppercase">
            Yayın tarihi
          </span>
          <DateStamp date={issue.date} size="md" />
        </p>

        <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream-dim sm:text-xl">
          {issue.teaser}
        </p>

        <IssuePdfAction issue={issue} className="mt-8" />
      </div>
    </div>
  );
}

export interface ArchiveIssueCardProps {
  issue: Issue;
  /** Kartın telefon eğim yönünü değiştirmek için sıra numarası. */
  index?: number;
}

/** /dergi arşiv ızgarasındaki sayı kartı. */
export function ArchiveIssueCard({ issue, index = 0 }: ArchiveIssueCardProps) {
  const headingId = `arsiv-${issue.slug}-baslik`;
  const tiltClass = index % 2 === 0 ? "-rotate-[1.2deg] sm:rotate-0" : "rotate-[1.2deg] sm:rotate-0";

  return (
    <article aria-labelledby={headingId} className="group flex h-full flex-col">
      <div className="relative mx-auto w-full max-w-[250px] sm:max-w-none">
        <Tape
          className={cn(
            "absolute -top-3 z-10",
            index % 2 === 0 ? "left-6 -rotate-6" : "right-6 rotate-6",
          )}
        />
        <div
          className={cn(
            "paper relative rounded-[3px] p-2.5 pb-4 shadow-card transition-transform duration-300 ease-out group-hover:translate-y-[-3px] group-hover:rotate-0 motion-reduce:transition-none",
            tiltClass,
          )}
        >
          <div className="overflow-hidden border border-maroon-950/25">
            <CoverArt variant={issue.coverVariant} decorative />
          </div>
          <div className="mt-2 flex items-center justify-between gap-3 px-1">
            <span className="font-script text-[1.35rem] leading-none text-maroon-950">
              {issue.numberLabel}
            </span>
            <DateStamp date={issue.date} tone="maroon" size="sm" />
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-1 flex-col">
        <p className="eyebrow text-[0.68rem]">{issue.season}</p>
        <h3
          id={headingId}
          className="mt-2 font-serif text-[1.85rem] leading-tight font-bold text-cream"
        >
          <span className="sr-only">{issue.numberLabel}: </span>
          {issue.title}
        </h3>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-cream-dim">{issue.teaser}</p>
        <IssuePdfAction issue={issue} className="mt-5 w-fit" />
      </div>
    </article>
  );
}
