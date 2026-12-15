import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type PlaidElement = "section" | "div" | "aside" | "header" | "footer" | "article";

export interface PlaidSectionProps {
  as?: PlaidElement;
  children: ReactNode;
  className?: string;
  /** İçeriği `max-w-6xl` kapsayıcıya alır. Varsayılan: true. */
  contained?: boolean;
  /**
   * Plaid desenin üzerine metin okunabilirliği için koyu bir katman ekler.
   * "soft" deseni hafifçe koyulaştırır, "strong" yoğun metin blokları içindir.
   */
  shade?: "none" | "soft" | "strong";
  id?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}

const shadeClasses: Record<Exclude<PlaidSectionProps["shade"], undefined>, string> = {
  none: "",
  soft: "bg-maroon-950/45",
  strong: "bg-maroon-950/70",
};

/**
 * Tartan plaid zeminli bölüm kabuğu.
 * `className` ile dikey boşluklar (py-*) veya ek stiller verilebilir.
 */
export function PlaidSection({
  as: Tag = "section",
  children,
  className,
  contained = true,
  shade = "soft",
  ...rest
}: PlaidSectionProps) {
  return (
    <Tag className={cn("plaid relative isolate overflow-hidden", className)} {...rest}>
      {shade !== "none" ? (
        <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0 -z-10", shadeClasses[shade])} />
      ) : null}
      <span aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10" />
      {contained ? (
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">{children}</div>
      ) : (
        <div className="relative">{children}</div>
      )}
    </Tag>
  );
}
