import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type PixelHeadingTag = "h1" | "h2" | "h3" | "p" | "span" | "div";
export type PixelHeadingSize = "sm" | "md" | "lg" | "xl";
export type PixelHeadingTone = "pink" | "cream";

export interface PixelHeadingProps {
  /** Piksel fontla yazılacak ana başlık (kısa tutun; örn. "What is TWEED?"). */
  children: ReactNode;
  /** İsteğe bağlı, altında el yazısı (Pinyon Script) vurgu satırı. */
  accent?: ReactNode;
  as?: PixelHeadingTag;
  size?: PixelHeadingSize;
  tone?: PixelHeadingTone;
  align?: "left" | "center";
  className?: string;
  accentClassName?: string;
  id?: string;
}

const sizeClasses: Record<PixelHeadingSize, string> = {
  sm: "text-[0.6rem] leading-[1.6] tracking-[0.04em]",
  md: "text-[0.8rem] leading-[1.55] tracking-[0.03em] sm:text-sm",
  lg: "text-[clamp(0.95rem,2.6vw,1.5rem)] leading-[1.5]",
  xl: "text-[clamp(1.3rem,5vw,2.9rem)] leading-[1.4]",
};

const toneClasses: Record<PixelHeadingTone, string> = {
  pink: "text-pink-300 text-glow-pink",
  cream: "text-cream",
};

/**
 * Piksel fontlu başlık + isteğe bağlı el yazısı vurgu satırı.
 * Moodboard'daki "MEET THE WEAVERS / of Tweed" ve "What is TWEED?"
 * kompozisyonlarının yeniden kullanılabilir hali.
 */
export function PixelHeading({
  children,
  accent,
  as: Tag = "h2",
  size = "lg",
  tone = "pink",
  align = "left",
  className,
  accentClassName,
  id,
}: PixelHeadingProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "font-pixel [overflow-wrap:anywhere]",
        sizeClasses[size],
        align === "center" && "text-center",
        className,
      )}
    >
      <span className={cn("block text-balance", toneClasses[tone])}>{children}</span>
      {accent ? (
        <span
          className={cn(
            "mt-2 block font-script text-[1.65em] leading-[0.95] font-normal tracking-normal text-pink-200 [overflow-wrap:normal]",
            accentClassName,
          )}
        >
          {accent}
        </span>
      ) : null}
    </Tag>
  );
}
