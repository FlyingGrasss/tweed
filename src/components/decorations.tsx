import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/* --------------------------------------------------------------------------
   Küçük dekoratif parçalar: bant, parıltı, ayraç.
   Hepsi `aria-hidden` olduğundan ekran okuyucular tarafından okunmaz.
   -------------------------------------------------------------------------- */

export interface TapeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "cream" | "pink";
}

/** Yarı saydam kâğıt bant şeridi (kartları ve fotoğrafları yapıştırmak için). */
export function Tape({ tone = "cream", className, ...rest }: TapeProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("tape pointer-events-none select-none", tone === "pink" && "tape-pink", className)}
      {...rest}
    />
  );
}

export interface SparkleProps {
  className?: string;
}

/** Dört uçlu piksel/editoryal parıltı. */
export function Sparkle({ className }: SparkleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn("h-4 w-4", className)}
      fill="currentColor"
    >
      <path d="M12 0c.6 6.4 5 10.8 12 12-7 1.2-11.4 5.6-12 12-.6-6.4-5-10.8-12-12 7-1.2 11.4-5.6 12-12Z" />
    </svg>
  );
}

export interface OrnamentRuleProps {
  className?: string;
}

/** Moodboard'daki "— ✦ —" ayracının sade hali. */
export function OrnamentRule({ className }: OrnamentRuleProps) {
  return (
    <span aria-hidden="true" className={cn("inline-flex items-center gap-3 text-pink-300", className)}>
      <span className="h-px w-10 bg-current opacity-60 sm:w-14" />
      <Sparkle className="h-2.5 w-2.5" />
      <span className="h-px w-10 bg-current opacity-60 sm:w-14" />
    </span>
  );
}
