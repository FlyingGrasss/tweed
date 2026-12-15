import type { QuoteVariant } from "@/content/quotes";
import { cn } from "@/lib/cn";
import { Sparkle } from "./decorations";

export interface QuoteFrameProps {
  quote: string;
  /** Alıntının sahibi; örn. "Vivienne Westwood". */
  attribution?: string;
  /** İsteğe bağlı küçük bağlam etiketi; örn. "Editoryal". */
  context?: string;
  /**
   * "plain": bordo zemin üzerinde açık serif alıntı.
   * "framed": yaldızlı çerçeve içinde, slate mavi panel üzerinde alıntı.
   */
  variant?: QuoteVariant;
  align?: "center" | "left";
  className?: string;
}

/**
 * Alıntı kutucuğu. Moodboard'daki iki alıntı sunumunu (düz serif ve
 * yaldızlı çerçeve) tek bileşende birleştirir.
 */
export function QuoteFrame({
  quote,
  attribution,
  context,
  variant = "plain",
  align = "center",
  className,
}: QuoteFrameProps) {
  if (variant === "framed") {
    return (
      <figure className={cn("gilded-frame relative w-full max-w-sm", className)}>
        <div className="relative flex min-h-[15rem] flex-col items-center justify-center border border-maroon-950/45 bg-panel px-6 py-10 text-center shadow-[inset_0_0_28px_rgba(26,3,6,0.45)] sm:px-8 sm:py-12">
          <Sparkle className="absolute top-3 left-3 h-3 w-3 text-gold/90" />
          <Sparkle className="absolute top-3 right-3 h-3 w-3 text-gold/90" />
          <Sparkle className="absolute bottom-3 left-3 h-3 w-3 text-gold/90" />
          <Sparkle className="absolute right-3 bottom-3 h-3 w-3 text-gold/90" />

          <blockquote className="font-serif text-[1.35rem] leading-snug font-medium text-balance text-pink-100 sm:text-2xl">
            {quote}
          </blockquote>

          {attribution ? (
            <figcaption className="mt-5 flex flex-col items-center gap-1.5 font-serif text-xs font-semibold tracking-[0.24em] text-pink-100/95 uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-pink-100/50" />
              <span>{attribution}</span>
              {context ? (
                <span className="text-[0.62rem] font-medium tracking-[0.2em] text-pink-200/80">{context}</span>
              ) : null}
            </figcaption>
          ) : null}
        </div>
      </figure>
    );
  }

  return (
    <figure
      className={cn(
        "relative max-w-md",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("mb-3 block h-px w-10 bg-pink-300/60", align === "center" && "mx-auto")}
      />
      <blockquote className="font-serif text-xl leading-snug text-balance text-cream italic sm:text-2xl">
        &ldquo;{quote}&rdquo;
      </blockquote>
      {attribution ? (
        <figcaption className="mt-3 font-serif text-sm font-semibold tracking-[0.2em] text-pink-300 uppercase">
          — {attribution}
        </figcaption>
      ) : null}
    </figure>
  );
}
