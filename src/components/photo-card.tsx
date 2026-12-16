import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

export interface PhotoCardProps {
  /** Fotoğraf yolu (public/ altından, örn. "/media/weavers/yagmur.jpg"). Boşsa yer tutucu portre çizilir. */
  src?: string;
  /** Fotoğrafın alternatif metni (görsel içerikli değilse kartı tarif eder). */
  alt: string;
  /** Polaroid altındaki el yazısı başlık; örn. "@tweedmagazine". */
  caption: string;
  /** İkincil küçük başlık; örn. kişi adı. */
  subcaption?: string;
  /** Kartın eğimi (derece). Varsayılan: -3. */
  tilt?: number;
  /** Ataşın konumu. Varsayılan: "right". */
  clip?: "left" | "right";
  /** Yer tutucu portrede gösterilecek baş harfler (boşsa `subcaption` / `caption` kullanılır). */
  initials?: string;
  /** LCP görseli olabilecek kartlarda görseli önceden yükler (next/image `preload`). */
  preload?: boolean;
  className?: string;
  /** Fotoğraf penceresinin altına, kâğıt üzerine eklenecek ek içerik. */
  children?: ReactNode;
}

function getInitials(source: string): string {
  const words = source
    .replace(/[@._-]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const letters = words.slice(0, 2).map((word) => word.charAt(0));
  return letters.join("").toLocaleUpperCase("tr-TR") || "TW";
}

function Paperclip() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" className="h-full w-full">
      <path
        d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PortraitPlaceholder({ label, initials }: { label: string; initials?: string }) {
  const text = (initials ?? getInitials(label)).slice(0, 3);
  return (
    <div role="img" aria-label={label} className="plaid absolute inset-0">
      <span aria-hidden="true" className="absolute inset-0 bg-maroon-950/45" />
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="flex h-[58%] w-[58%] items-center justify-center rounded-full border-2 border-pink-300/60 bg-maroon-900/95 shadow-[inset_0_0_0_6px_rgba(247,196,212,0.14),0_10px_24px_rgba(8,1,3,0.55)]">
          <span className="font-pixel text-lg leading-none text-pink-200 sm:text-xl">{text}</span>
        </span>
      </span>
    </div>
  );
}

/**
 * Polaroid tarzı fotoğraf kartı: krem kâğıt çerçeve, üstte ataş,
 * hafif eğim ve altta el yazısı başlık. Hover'da (hareket azaltma
 * tercih edilmediyse) düzleşir.
 */
export function PhotoCard({
  src,
  alt,
  caption,
  subcaption,
  tilt = -3,
  clip = "right",
  initials,
  preload = false,
  className,
  children,
}: PhotoCardProps) {
  const style = { "--tilt": `${tilt}deg` } as CSSProperties;

  return (
    <figure
      style={style}
      className={cn(
        "paper group/card relative w-full max-w-[264px] rotate-[var(--tilt)] rounded-[3px] p-3 pb-12 shadow-card transition-transform duration-300 ease-out hover:rotate-0 motion-reduce:transition-none",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute -top-4 z-10 h-11 w-10 text-cream drop-shadow-[0_5px_6px_rgba(8,1,3,0.6)]",
          clip === "left" ? "left-5 -scale-x-100 -rotate-45" : "right-5 -rotate-45",
        )}
      >
        <Paperclip />
      </span>

      <div className="relative aspect-square overflow-hidden rounded-[2px] bg-maroon-900 shadow-[inset_0_0_0_1px_rgba(26,3,6,0.55)]">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            preload={preload}
            sizes="(min-width: 1024px) 264px, (min-width: 640px) 40vw, 70vw"
            className="object-cover"
          />
        ) : (
          <PortraitPlaceholder label={alt} initials={initials} />
        )}
      </div>

      {children ? <div className="relative mt-3 text-[0.95rem] leading-snug text-maroon-900">{children}</div> : null}

      <figcaption className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2">
        <span className="font-script text-[1.45rem] leading-none text-maroon-950">{caption}</span>
        {subcaption ? (
          <span className="pb-0.5 text-right text-[0.62rem] leading-tight font-bold tracking-[0.16em] text-maroon-700 uppercase">
            {subcaption}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
