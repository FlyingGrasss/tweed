import type { SocialKind, SocialLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { Sparkle, Tape } from "./decorations";

const KIND_LABELS: Record<SocialKind, string> = {
  instagram: "Instagram",
  email: "E-posta",
  other: "Bağlantı",
};

function isExternalSocial(social: SocialLink): boolean {
  return social.kind === "instagram" || social.kind === "other";
}

export interface SocialLinkListProps {
  socials: readonly SocialLink[];
  className?: string;
}

/**
 * Koyu zemin üzerinde kompakt iletişim listesi (DM / e-posta bağlantıları).
 * Başvuru ve tasarım gönderim panellerindeki "çok yakında" durumlarında kullanılır.
 */
export function SocialLinkList({ socials, className }: SocialLinkListProps) {
  return (
    <ul className={cn("divide-y divide-pink-300/15 border-y border-pink-300/15", className)}>
      {socials.map((social) => {
        const external = isExternalSocial(social);
        return (
          <li key={social.url}>
            <a
              href={social.url}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between gap-4 py-3.5"
            >
              <span className="min-w-0">
                <span className="block text-[0.66rem] font-semibold tracking-[0.2em] text-pink-300/85 uppercase">
                  {social.label}
                </span>
                <span className="mt-1 block font-serif text-xl leading-snug font-semibold break-words text-cream transition-colors group-hover:text-pink-200">
                  {social.handle}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 font-serif text-lg leading-none text-pink-300 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              >
                {external ? "↗" : "→"}
              </span>
              {external ? <span className="sr-only"> (yeni sekmede açılır)</span> : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export interface ContactCardsProps {
  socials: readonly SocialLink[];
  className?: string;
}

/**
 * /iletisim sayfasındaki kartpostal tarzı iletişim kartları.
 * Her kart tek bir bağlantıdır; içinde başka etkileşimli öğe barındırmaz.
 */
export function ContactCards({ socials, className }: ContactCardsProps) {
  return (
    <ul
      className={cn(
        "grid gap-9 sm:grid-cols-2 sm:gap-8",
        socials.length === 3 && "lg:grid-cols-3 lg:gap-7",
        className,
      )}
    >
      {socials.map((social, index) => {
        const external = isExternalSocial(social);
        const tiltClass =
          index % 2 === 0 ? "-rotate-[1.5deg] sm:rotate-0" : "rotate-[1.5deg] sm:rotate-0";
        const actionLabel =
          social.kind === "email"
            ? "E-posta gönder"
            : social.kind === "instagram"
              ? "DM gönder"
              : "Bağlantıyı aç";

        return (
          <li
            key={social.url}
            className={cn(
              index === 2 && socials.length === 3 && "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-sm lg:col-span-1 lg:mx-0 lg:max-w-none",
            )}
          >
            <a
              href={social.url}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className={cn(
                "paper group relative flex h-full flex-col rounded-[3px] p-6 pb-6 shadow-card transition-transform duration-300 ease-out hover:rotate-0 motion-reduce:transition-none sm:p-7",
                tiltClass,
              )}
            >
              <Tape
                tone={index % 2 === 0 ? "pink" : "cream"}
                className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2"
              />

              <span className="flex items-center justify-between gap-3">
                <span className="text-[0.68rem] font-bold tracking-[0.24em] text-maroon-700 uppercase">
                  {KIND_LABELS[social.kind]}
                </span>
                <Sparkle className="h-3 w-3 text-maroon-500" />
              </span>

              <span className="mt-5 block font-serif text-[1.05rem] leading-snug font-semibold tracking-[0.03em] text-maroon-900">
                {social.label}
              </span>
              <span className="mt-1.5 block font-serif text-[1.4rem] leading-tight font-bold break-words text-maroon-950 [overflow-wrap:anywhere] sm:text-2xl">
                {social.handle}
              </span>

              <span className="mt-auto flex items-center gap-2 pt-7 text-[0.74rem] font-bold tracking-[0.18em] text-maroon-700 uppercase">
                {actionLabel}
                <span
                  aria-hidden="true"
                  className="font-serif text-base leading-none transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                >
                  →
                </span>
                {external ? <span className="sr-only"> (yeni sekmede açılır)</span> : null}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
