import type { DesignSubmission } from "@/content/designs";
import { cn } from "@/lib/cn";
import { DateStamp } from "./date-stamp";
import { DesignArt } from "./design-art";
import { Tape } from "./decorations";

export interface DesignsGalleryProps {
  designs: readonly DesignSubmission[];
  className?: string;
}

/**
 * Topluluk tasarımlarının duyarlı galerisi.
 * Telefon: tek sütun, yatay "editoryal dizin" düzeni (görsel solda, küçük eğimli
 * kâğıt çerçeveyle; başlık, yazar, not ve tarih sağda).
 * Küçük tablet (sm): 2 sütun, dikey kartlar ve ikinci sütunda kademeli kayma.
 * Dizüstü / masaüstü (lg+): 4 sütun.
 */
export function DesignsGallery({ designs, className }: DesignsGalleryProps) {
  return (
    <ul
      className={cn(
        "grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-16",
        className,
      )}
    >
      {designs.map((design, index) => {
        const number = String(index + 1).padStart(2, "0");
        const headingId = `tasarim-${design.slug}`;
        const tiltClass =
          index % 2 === 0 ? "-rotate-[1.3deg] sm:rotate-0" : "rotate-[1.3deg] sm:rotate-0";

        return (
          <li
            key={design.id}
            className={cn("group", index % 2 === 1 && "sm:mt-10 lg:mt-0")}
          >
            <article
              aria-labelledby={headingId}
              className="grid grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] items-start gap-4 sm:block"
            >
              <div
                className={cn(
                  "relative transition-transform duration-300 ease-out group-hover:rotate-0 motion-reduce:transition-none",
                  tiltClass,
                )}
              >
                <Tape
                  tone={index % 3 === 0 ? "pink" : "cream"}
                  className="absolute -top-3 left-1/2 z-10 w-16 -translate-x-1/2 -rotate-3 sm:w-20"
                />
                <div className="paper relative rounded-[3px] p-2 shadow-card sm:pb-3">
                  <div className="overflow-hidden border border-maroon-950/25">
                    <DesignArt variant={design.art} decorative />
                  </div>
                  <div className="mt-2 hidden items-center justify-between gap-2 px-0.5 sm:flex">
                    <span className="font-pixel text-[0.55rem] leading-none text-maroon-700">
                      No. {number}
                    </span>
                    <DateStamp date={design.date} tone="maroon" size="sm" />
                  </div>
                </div>
              </div>

              <div className="flex h-full min-w-0 flex-col pt-0.5 sm:pt-0">
                <span className="font-pixel text-[0.55rem] leading-none text-pink-300/75 sm:hidden">
                  No. {number}
                </span>
                <h3
                  id={headingId}
                  className="mt-2 font-serif text-[1.4rem] leading-[1.1] font-bold text-cream sm:text-[1.55rem]"
                >
                  {design.title}
                </h3>
                <p className="mt-1.5 text-[0.64rem] font-semibold tracking-[0.18em] text-pink-300 uppercase sm:mt-2">
                  {design.author}
                </p>
                <p className="mt-2.5 text-[0.97rem] leading-snug text-cream-dim sm:mt-3 sm:text-[1.02rem] sm:leading-relaxed">
                  {design.note}
                </p>
                <DateStamp date={design.date} className="mt-3 sm:hidden" />
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
