import { Suspense } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { Sparkle } from "./decorations";
import { DesktopNavFallback, SiteNav } from "./site-nav";

/**
 * Yapışkan üst çubuk: TWEED piksel kelime markası, masaüstü menüsü ve
 * mobil menü. Mobil menü istemci tarafında açılıp kapanır.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-pink-300/15 bg-maroon-950/90 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-[4.5rem]">
        <Link
          href="/"
          aria-label="TWEED ana sayfa"
          className="group inline-flex items-center gap-2.5 py-2"
        >
          <span className="font-pixel text-[0.95rem] tracking-[0.04em] text-pink-300 text-glow-pink transition-colors group-hover:text-pink-200 sm:text-base">
            TWEED
          </span>
          <Sparkle className="h-2.5 w-2.5 text-pink-300/80 transition-transform duration-300 group-hover:rotate-90" />
        </Link>

        <Suspense fallback={<DesktopNavFallback links={siteConfig.nav} />}>
          <SiteNav links={siteConfig.nav} />
        </Suspense>
      </div>
    </header>
  );
}
