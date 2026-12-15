import type { ReactNode } from "react";
import type { CoverVariant } from "@/content/issues";
import { cn } from "@/lib/cn";

export interface CoverArtProps {
  variant: CoverVariant;
  /** Ekran okuyucular için açıklama; verilmezse varyanta özel Türkçe başlık kullanılır. */
  title?: string;
  /** Yanında dergi adı yazan kartlarda true yapın: SVG aria-hidden olur. */
  decorative?: boolean;
  className?: string;
}

const DEFAULT_TITLES: Record<CoverVariant, string> = {
  "what-is-tweed": "TWEED kapak tasarımı: “What is TWEED?” piksel yazısı ve noktalı kalp",
  weavers: "TWEED kapak tasarımı: “Meet the Weavers of Tweed”",
  frame: "TWEED kapak tasarımı: yaldızlı çerçeve içinde alıntı",
  tartan: "TWEED kapak tasarımı: tartan desen üzerinde krem kâğıt ve TWEED yazısı",
};

/* --------------------------------------------------------------------------
   Prosedürel yardımcılar (harici görsel veya <defs> kimliği gerektirmez)
   -------------------------------------------------------------------------- */

const PLAID_BANDS = [
  { offset: 0, size: 10, fill: "#100306", opacity: 0.78 },
  { offset: 14, size: 18, fill: "#80182a", opacity: 0.62 },
  { offset: 38, size: 2, fill: "#e8dcc8", opacity: 0.55 },
  { offset: 44, size: 1.5, fill: "#f7c4d4", opacity: 0.6 },
  { offset: 50, size: 2, fill: "#567a62", opacity: 0.65 },
  { offset: 58, size: 4, fill: "#100306", opacity: 0.8 },
];
const PLAID_PERIOD = 68;

/** Verilen dikdörtgen alanı tartan bantlarıyla doldurur. */
function PlaidField({ x, y, width, height }: { x: number; y: number; width: number; height: number }) {
  const bands: ReactNode[] = [];

  for (let start = y - PLAID_PERIOD; start < y + height; start += PLAID_PERIOD) {
    for (const band of PLAID_BANDS) {
      const top = Math.max(y, start + band.offset);
      const bottom = Math.min(y + height, start + band.offset + band.size);
      if (bottom > top) {
        bands.push(
          <rect
            key={`h-${start}-${band.offset}`}
            x={x}
            y={top}
            width={width}
            height={bottom - top}
            fill={band.fill}
            opacity={band.opacity}
          />,
        );
      }
    }
  }

  for (let start = x - PLAID_PERIOD; start < x + width; start += PLAID_PERIOD) {
    for (const band of PLAID_BANDS) {
      const left = Math.max(x, start + band.offset);
      const right = Math.min(x + width, start + band.offset + band.size);
      if (right > left) {
        bands.push(
          <rect
            key={`v-${start}-${band.offset}`}
            x={left}
            y={y}
            width={right - left}
            height={height}
            fill={band.fill}
            opacity={band.opacity}
          />,
        );
      }
    }
  }

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill="#3d0a12" />
      {bands}
    </g>
  );
}

const HEART_ROWS = [
  "..##...##..",
  ".####.####.",
  "###########",
  "###########",
  ".#########.",
  "..#######..",
  "...#####...",
  "....###....",
  ".....#.....",
];

/** Noktalardan oluşan piksel kalp (moodboard alt sol kare). */
function DottedHeart({
  cx,
  cy,
  cell = 13,
  radius = 2.8,
  fill = "#f7c4d4",
  opacity = 0.42,
}: {
  cx: number;
  cy: number;
  cell?: number;
  radius?: number;
  fill?: string;
  opacity?: number;
}) {
  const cols = HEART_ROWS[0].length;
  const rows = HEART_ROWS.length;
  const originX = cx - (cols * cell) / 2;
  const originY = cy - (rows * cell) / 2;
  const dots: ReactNode[] = [];

  HEART_ROWS.forEach((row, rowIndex) => {
    [...row].forEach((mark, colIndex) => {
      if (mark === "#") {
        dots.push(
          <circle
            key={`${rowIndex}-${colIndex}`}
            cx={originX + colIndex * cell + cell / 2}
            cy={originY + rowIndex * cell + cell / 2}
            r={radius}
            fill={fill}
            opacity={opacity}
          />,
        );
      }
    });
  });

  return <g>{dots}</g>;
}

/** Dört uçlu parıltı; (x, y) merkez olacak şekilde ölçeklenir. */
function SvgSparkle({
  x,
  y,
  size,
  fill = "#f7c4d4",
  opacity = 1,
}: {
  x: number;
  y: number;
  size: number;
  fill?: string;
  opacity?: number;
}) {
  const scale = size / 24;
  return (
    <path
      d="M12 0c.6 6.4 5 10.8 12 12-7 1.2-11.4 5.6-12 12-.6-6.4-5-10.8-12-12 7-1.2 11.4-5.6 12-12Z"
      transform={`translate(${x - 12 * scale} ${y - 12 * scale}) scale(${scale})`}
      fill={fill}
      opacity={opacity}
    />
  );
}

/* --------------------------------------------------------------------------
   Kapak varyantları (400 × 560 — yaklaşık 5:7 dergi oranı)
   -------------------------------------------------------------------------- */

function WhatIsTweedCover() {
  return (
    <>
      <rect width="400" height="560" fill="#2a0508" />
      <PlaidField x={0} y={0} width={400} height={68} />
      <PlaidField x={0} y={492} width={400} height={68} />

      <DottedHeart cx={200} cy={206} cell={13} radius={2.8} opacity={0.4} />
      <SvgSparkle x={64} y={110} size={20} opacity={0.8} />
      <SvgSparkle x={336} y={140} size={14} fill="#fbdce6" opacity={0.7} />
      <SvgSparkle x={318} y={96} size={10} fill="#f4ebdd" opacity={0.6} />

      {/* Piksel başlık — hafif glitch / gölge kopyalarıyla */}
      <text x={203} y={352} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={26} fill="#9a3243" opacity={0.8}>
        What is
      </text>
      <text x={197} y={352} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={26} fill="#ec9cb6" opacity={0.7}>
        What is
      </text>
      <text x={200} y={352} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={26} fill="#f7c4d4">
        What is
      </text>

      <text x={204} y={416} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={44} fill="#9a3243" opacity={0.8}>
        TWEED?
      </text>
      <text x={196} y={416} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={44} fill="#ec9cb6" opacity={0.7}>
        TWEED?
      </text>
      <text x={200} y={416} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={44} fill="#f7c4d4">
        TWEED?
      </text>

      <text
        x={200}
        y={462}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={16}
        fontStyle="italic"
        fill="#f4ebdd"
        opacity={0.88}
      >
        öğrenci editoryal dergi &amp; topluluk
      </text>
    </>
  );
}

function WeaversCover() {
  return (
    <>
      <rect width="400" height="560" fill="#2a0508" />
      <PlaidField x={0} y={0} width={400} height={52} />
      <PlaidField x={0} y={508} width={400} height={52} />

      <text x={200} y={140} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={34} fill="#f7c4d4">
        MEET THE
      </text>
      <text x={200} y={186} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={34} fill="#f7c4d4">
        WEAVERS
      </text>

      <text x={200} y={274} textAnchor="middle" fontFamily="var(--font-script)" fontSize={70} fill="#7a1626">
        of Tweed
      </text>
      <text x={200} y={271} textAnchor="middle" fontFamily="var(--font-script)" fontSize={70} fill="#fbdce6">
        of Tweed
      </text>

      <text x={200} y={330} textAnchor="middle" fontFamily="var(--font-serif)" fontSize={16} fill="#dccfbc">
        proudly presented
      </text>
      <text x={200} y={352} textAnchor="middle" fontFamily="var(--font-serif)" fontSize={16} fill="#dccfbc">
        to you by:
      </text>
      <text
        x={200}
        y={388}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={21}
        fontWeight={600}
        fill="#f4ebdd"
      >
        Yağmur Kepenek &amp; Mete Topraklı
      </text>

      <line x1={122} y1={418} x2={184} y2={418} stroke="#f7c4d4" strokeWidth="1.2" opacity="0.7" />
      <SvgSparkle x={200} y={418} size={11} opacity={0.95} />
      <line x1={216} y1={418} x2={278} y2={418} stroke="#f7c4d4" strokeWidth="1.2" opacity="0.7" />

      <text
        x={200}
        y={470}
        textAnchor="middle"
        fontFamily="var(--font-pixel)"
        fontSize={12}
        fill="#f7c4d4"
        opacity={0.9}
      >
        TWEED
      </text>
    </>
  );
}

function FrameCover() {
  return (
    <>
      <PlaidField x={0} y={0} width={400} height={560} />
      <rect width="400" height="560" fill="#1a0306" opacity="0.52" />

      <text x={200} y={88} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={13} fill="#f7c4d4">
        TWEED
      </text>

      {/* Yaldızlı çerçeve katmanları */}
      <rect x={58} y={120} width={284} height={330} fill="#6f5121" />
      <rect x={62} y={124} width={276} height={322} fill="#d2a85c" />
      <rect x={70} y={132} width={260} height={306} fill="#a57c39" />
      <rect x={78} y={140} width={244} height={290} fill="#f0d089" opacity={0.55} />
      <rect x={84} y={146} width={232} height={278} fill="#8f6a2e" />
      <rect x={88} y={150} width={224} height={270} fill="#566374" />
      <rect x={88} y={150} width={224} height={270} fill="none" stroke="#1a0306" strokeWidth="2" opacity="0.45" />

      <SvgSparkle x={70} y={132} size={13} fill="#f6dfa4" opacity={0.95} />
      <SvgSparkle x={330} y={132} size={13} fill="#f6dfa4" opacity={0.95} />
      <SvgSparkle x={70} y={438} size={13} fill="#f6dfa4" opacity={0.95} />
      <SvgSparkle x={330} y={438} size={13} fill="#f6dfa4" opacity={0.95} />

      <text
        x={200}
        y={230}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={24}
        fontWeight={600}
        fill="#fdeef3"
      >
        Hükümet
      </text>
      <text
        x={200}
        y={260}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={24}
        fontWeight={600}
        fill="#fdeef3"
      >
        inanır ki,
      </text>
      <text
        x={200}
        y={290}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={24}
        fontWeight={600}
        fill="#fdeef3"
      >
        yapay zekanın
      </text>
      <text
        x={200}
        y={320}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={24}
        fontWeight={600}
        fill="#fdeef3"
      >
        sanatta yeri
      </text>
      <text
        x={200}
        y={350}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={24}
        fontWeight={600}
        fill="#fdeef3"
      >
        yoktur.
      </text>

      <text
        x={200}
        y={494}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={17}
        fontStyle="italic"
        fill="#f4ebdd"
        opacity={0.92}
      >
        “a creation without soul, isn’t a creation at all.”
      </text>
    </>
  );
}

const TORN_BAND_POINTS =
  "0,204 18,196 42,202 71,193 104,200 140,194 178,201 214,195 250,202 287,194 321,201 354,195 382,202 400,197 400,360 381,367 352,359 318,366 282,358 246,366 210,359 176,367 140,360 106,368 70,360 38,367 16,360 0,365";

function TartanCover() {
  return (
    <>
      <PlaidField x={0} y={0} width={400} height={560} />
      <rect width="400" height="560" fill="#1a0306" opacity="0.36" />

      <DottedHeart cx={200} cy={88} cell={7} radius={1.7} opacity={0.55} />
      <SvgSparkle x={58} y={62} size={18} opacity={0.85} />
      <SvgSparkle x={342} y={110} size={13} fill="#fbdce6" opacity={0.75} />
      <text x={200} y={172} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={14} fill="#f7c4d4">
        What is
      </text>

      {/* Yırtık krem kâğıt şerit: önce gölge, sonra kâğıt */}
      <polygon points={TORN_BAND_POINTS} transform="translate(0 7)" fill="#12040a" opacity={0.45} />
      <polygon points={TORN_BAND_POINTS} fill="#f4ebdd" />

      <text
        x={200}
        y={252}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={12}
        fontWeight={700}
        letterSpacing="0.3em"
        fill="#7a1626"
      >
        ÖĞRENCİ EDİTORYAL DERGİ
      </text>
      <text x={200} y={314} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={46} fill="#2a0508">
        TWEED
      </text>
      <text x={200} y={346} textAnchor="middle" fontFamily="var(--font-script)" fontSize={34} fill="#671323">
        of Tweed
      </text>

      <SvgSparkle x={62} y={442} size={24} opacity={0.85} />
      <SvgSparkle x={336} y={430} size={16} fill="#f4ebdd" opacity={0.8} />
      <SvgSparkle x={306} y={502} size={12} fill="#fbdce6" opacity={0.8} />
      <text x={200} y={498} textAnchor="middle" fontFamily="var(--font-script)" fontSize={36} fill="#fbdce6">
        by the Weavers
      </text>
    </>
  );
}

const VARIANT_ART: Record<CoverVariant, () => ReactNode> = {
  "what-is-tweed": WhatIsTweedCover,
  weavers: WeaversCover,
  frame: FrameCover,
  tartan: TartanCover,
};

/**
 * Dergi sayıları için prosedürel SVG kapak.
 * Tamamen kodla çizilir; harici görsel gerektirmez.
 */
export function CoverArt({ variant, title, decorative = false, className }: CoverArtProps) {
  const Art = VARIANT_ART[variant];
  const label = title ?? DEFAULT_TITLES[variant];

  return (
    <svg
      viewBox="0 0 400 560"
      className={cn("block h-auto w-full", className)}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : label}
      focusable="false"
    >
      {decorative ? null : <title>{label}</title>}
      <Art />
    </svg>
  );
}
