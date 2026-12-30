import Link from "next/link";
import { isApplicationFormOpen, siteConfig } from "@/content/site";
import { OrnamentRule, Sparkle } from "./decorations";

/** Alt bilgi: slogan, gezinme ve sosyal / iletişim bağlantıları. */
export function SiteFooter() {
  return (
    <footer className="relative bg-maroon-950">
      {/* Tartan şerit */}
      <div aria-hidden="true" className="plaid h-2.5 w-full border-y border-maroon-950/70" />

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-10 lg:py-16">
        <div className="max-w-md">
          <Link href="/" aria-label="TWEED ana sayfa" className="inline-flex items-center gap-2.5">
            <span className="font-pixel text-base tracking-[0.04em] text-pink-300 text-glow-pink">TWEED</span>
            <Sparkle className="h-2.5 w-2.5 text-pink-300/80" />
          </Link>
          <p className="mt-4 font-script text-3xl leading-none text-pink-200">of Tweed</p>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-cream-dim">{siteConfig.tagline}.</p>
          <p className="mt-2 text-[0.98rem] leading-relaxed text-cream-dim/85">{siteConfig.description}</p>
          <OrnamentRule className="mt-6" />
        </div>

        <nav aria-label="Alt bilgi menüsü">
          <h2 className="font-pixel text-[0.6rem] tracking-[0.08em] text-pink-300 uppercase">Gezinme</h2>
          <ul className="mt-5 space-y-2.5">
            {siteConfig.nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[0.95rem] font-semibold tracking-[0.08em] text-cream-dim uppercase transition-colors hover:text-pink-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-pixel text-[0.6rem] tracking-[0.08em] text-pink-300 uppercase">Bize Ulaş</h2>
          <ul className="mt-5 space-y-3.5">
            {siteConfig.socials.map((social) => {
              const isExternal = social.kind === "instagram" || social.kind === "other";
              return (
                <li key={social.url} className="flex flex-col gap-0.5">
                  <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-pink-300/80 uppercase">
                    {social.label}
                  </span>
                  <a
                    href={social.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="w-fit font-serif text-xl leading-snug font-semibold [overflow-wrap:anywhere] text-cream underline decoration-pink-300/40 decoration-1 underline-offset-[6px] transition-colors hover:text-pink-200 hover:decoration-pink-200"
                  >
                    {social.handle}
                    {isExternal ? <span className="sr-only"> (yeni sekmede açılır)</span> : null}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-cream-dim/75">
            Başvurular ve iş birlikleri için bize yazın;{" "}
            {isApplicationFormOpen()
              ? "başvuru formu yayında."
              : "başvuru formu çok yakında burada olacak."}
          </p>
        </div>
      </div>

      <div className="border-t border-pink-300/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-[0.8rem] tracking-[0.08em] text-cream-dim/70 uppercase sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 {siteConfig.name} — Öğrencilerin yarattığı editoryal dergi.</p>
          <p className="font-serif normal-case">Tartan, pembe ve biraz kâğıt tozuyla dokundu.</p>
        </div>
      </div>
    </footer>
  );
}
