"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { KeyboardEvent } from "react";
import { useId, useRef, useState } from "react";
import type { NavLink } from "@/content/site";
import { cn } from "@/lib/cn";

/** Bir bağlantının bulunduğumuz rotaya göre etkin olup olmadığını hesaplar. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopLinks({ links, pathname }: { links: readonly NavLink[]; pathname?: string }) {
  return (
    <ul className="flex items-center gap-5 xl:gap-7">
      {links.map((link) => {
        const active = pathname ? isActivePath(pathname, link.href) : false;
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-block py-1 text-[0.76rem] font-semibold tracking-[0.15em] whitespace-nowrap uppercase transition-colors",
                active
                  ? "text-pink-300 underline decoration-pink-300/70 decoration-2 underline-offset-[7px]"
                  : "text-cream-dim hover:text-pink-200",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Suspense yedeği: rota bilgisi beklenirken (ör. bilinmeyen dinamik param)
 * aktif bağlantı işareti olmadan masaüstü menüsünü gösterir.
 * Mobil menü düğmesi yalnızca etkileşimli `SiteNav` içinde yer alır.
 */
export function DesktopNavFallback({ links }: { links: readonly NavLink[] }) {
  return (
    <nav aria-label="Ana menü" className="hidden lg:block">
      <DesktopLinks links={links} />
    </nav>
  );
}

/**
 * Masaüstü menüsü + erişilebilir mobil menü.
 * `usePathname` kullandığı için üst bileşende bir `<Suspense>` sınırı içinde
 * yer almalıdır (Next.js `cacheComponents` davranışı).
 */
export function SiteNav({ links }: { links: readonly NavLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      buttonRef.current?.focus();
    }
  }

  return (
    <div className="flex items-center" onKeyDown={handleKeyDown}>
      <nav aria-label="Ana menü" className="hidden lg:block">
        <DesktopLinks links={links} pathname={pathname} />
      </nav>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 w-11 items-center justify-center border border-pink-300/40 text-pink-200 transition-colors hover:border-pink-200 hover:text-pink-100 lg:hidden"
      >
        <span aria-hidden="true" className="relative block h-3.5 w-5">
          <span
            className={cn(
              "absolute top-0 left-0 h-0.5 w-5 bg-current transition-transform duration-200",
              open && "translate-y-[6px] rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute top-1.5 left-0 h-0.5 w-5 bg-current transition-opacity duration-200",
              open && "opacity-0",
            )}
          />
          <span
            className={cn(
              "absolute top-3 left-0 h-0.5 w-5 bg-current transition-transform duration-200",
              open && "-translate-y-[6px] -rotate-45",
            )}
          />
        </span>
      </button>

      {/* Kapalıyken `hidden` olduğu için panel odak sırasına girmez. */}
      <div
        id={menuId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-pink-300/20 bg-maroon-900 shadow-tile lg:hidden"
      >
        <nav aria-label="Mobil menü">
          <ul className="mx-auto flex w-full max-w-6xl flex-col px-5 py-3 sm:px-8">
            {links.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href} className="border-b border-pink-300/10 last:border-b-0">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMenu}
                    className={cn(
                      "flex min-h-12 items-center justify-between gap-3 py-3 font-serif text-lg font-semibold tracking-[0.1em] uppercase transition-colors",
                      active ? "text-pink-300" : "text-cream hover:text-pink-200",
                    )}
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true" className={cn("font-pixel text-[0.55rem]", active ? "text-pink-300" : "text-pink-300/40")}>
                      {active ? "●" : "✦"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
