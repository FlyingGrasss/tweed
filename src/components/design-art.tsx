import type { ReactNode } from "react";
import type { DesignArtVariant } from "@/content/designs";
import { cn } from "@/lib/cn";

export interface DesignArtProps {
  variant: DesignArtVariant;
  /** Ekran okuyucular için açıklama; verilmezse varyanta özel Türkçe başlık kullanılır. */
  title?: string;
  /** Yanında tasarım adı yazan kartlarda true yapın: SVG aria-hidden olur. */
  decorative?: boolean;
  className?: string;
}

const DEFAULT_TITLES: Record<DesignArtVariant, string> = {
  thread: "Topluluk tasarımı: bordo tartan desen üzerinde T harfi",
  "pixel-heart": "Topluluk tasarımı: Piksel Kalp",
  bow: "Topluluk tasarımı: Kurdele (tartan fiyonk)",
  frame: "Topluluk tasarımı: Çerçeveli Cümle (yaldızlı çerçeve)",
  sparkle: "Topluluk tasarımı: Yıldız Tozu (pembe parıltılar)",
  "torn-paper": "Topluluk tasarımı: Yırtık Sayfa (krem kâğıt ve TWEED yazısı)",
  "photo-strip": "Topluluk tasarımı: Fotoğrafçı Şeridi (üç polaroid ve ataş)",
  checker: "Topluluk tasarımı: Kontrol Panosu (damalı desen)",
};

/* --------------------------------------------------------------------------
   Ortak yardımcılar
   -------------------------------------------------------------------------- */

function SparkleMark({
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

/** Basit silüet portre: polaroid içi yer tutucu fotoğraf. */
function Silhouette({
  cx,
  cy,
  scale = 1,
  fill = "#f7c4d4",
}: {
  cx: number;
  cy: number;
  scale?: number;
  fill?: string;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`} fill={fill}>
      <circle cx={0} cy={-16} r={22} opacity={0.9} />
      <path d="M-42 46 C-36 10 36 10 42 46 Z" opacity={0.72} />
    </g>
  );
}

function PaperclipMark({ x, y, rotate = -35 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(1.05)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"
        stroke="#1a0306"
        strokeWidth="3.4"
        opacity={0.4}
        transform="translate(1.2 1.6)"
      />
      <path
        d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"
        stroke="#f4ebdd"
        strokeWidth="2"
      />
    </g>
  );
}

/* --------------------------------------------------------------------------
   Sekiz topluluk tasarımı (400 × 400)
   -------------------------------------------------------------------------- */

function ThreadArt() {
  const period = 50;
  const bands = [
    { off: 0, w: 9, fill: "#100306", opacity: 0.78 },
    { off: 11, w: 14, fill: "#80182a", opacity: 0.7 },
    { off: 30, w: 2, fill: "#e8dcc8", opacity: 0.6 },
    { off: 35, w: 1.5, fill: "#f7c4d4", opacity: 0.65 },
    { off: 41, w: 2, fill: "#567a62", opacity: 0.65 },
    { off: 45, w: 3, fill: "#100306", opacity: 0.8 },
  ];
  const stripes: ReactNode[] = [];

  for (let start = -period; start < 400 + period; start += period) {
    for (const band of bands) {
      stripes.push(
        <rect
          key={`v-${start}-${band.off}`}
          x={start + band.off}
          y={0}
          width={band.w}
          height={400}
          fill={band.fill}
          opacity={band.opacity}
        />,
      );
      stripes.push(
        <rect
          key={`h-${start}-${band.off}`}
          x={0}
          y={start + band.off}
          width={400}
          height={band.w}
          fill={band.fill}
          opacity={band.opacity}
        />,
      );
    }
  }

  return (
    <>
      <rect width="400" height="400" fill="#3d0a12" />
      {stripes}
      <rect width="400" height="400" fill="#1a0306" opacity="0.2" />
      <rect x="166" y="166" width="68" height="68" fill="#2a0508" />
      <rect x="172" y="172" width="56" height="56" fill="none" stroke="#f7c4d4" strokeWidth="2" />
      <text x="200" y="212" textAnchor="middle" fontFamily="var(--font-pixel)" fontSize="26" fill="#f7c4d4">
        T
      </text>
    </>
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

function PixelHeartArt() {
  const cell = 24;
  const originX = 68;
  const originY = 58;
  const shadowCells: ReactNode[] = [];
  const cells: ReactNode[] = [];

  HEART_ROWS.forEach((row, rowIndex) => {
    [...row].forEach((mark, colIndex) => {
      if (mark !== "#") return;
      const x = originX + colIndex * cell;
      const y = originY + rowIndex * cell;
      shadowCells.push(
        <rect key={`s-${rowIndex}-${colIndex}`} x={x + 8} y={y + 8} width={cell - 3} height={cell - 3} fill="#671323" />,
      );
      cells.push(
        <rect
          key={`c-${rowIndex}-${colIndex}`}
          x={x}
          y={y}
          width={cell - 3}
          height={cell - 3}
          fill={(rowIndex + colIndex) % 5 === 0 ? "#fbdce6" : "#f7c4d4"}
        />,
      );
    });
  });

  return (
    <>
      <rect width="400" height="400" fill="#2a0508" />
      <rect x="0" y="0" width="400" height="14" fill="#671323" />
      <rect x="0" y="386" width="400" height="14" fill="#671323" />
      {shadowCells}
      {cells}
      <SparkleMark x={70} y={74} size={18} opacity={0.85} />
      <SparkleMark x={330} y={98} size={14} fill="#fbdce6" opacity={0.8} />
      <SparkleMark x={316} y={304} size={12} fill="#f4ebdd" opacity={0.75} />
      <text x={200} y={352} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={14} fill="#fbdce6" opacity={0.9}>
        TWEED
      </text>
    </>
  );
}

function BowArt() {
  return (
    <>
      <rect width="400" height="400" fill="#2a0508" />
      <SparkleMark x={92} y={84} size={20} opacity={0.85} />
      <SparkleMark x={318} y={92} size={14} fill="#fbdce6" opacity={0.75} />
      <SparkleMark x={314} y={328} size={16} opacity={0.8} />
      <SparkleMark x={76} y={320} size={12} fill="#f4ebdd" opacity={0.7} />

      {/* Kurdele kuyrukları */}
      <path d="M186 214 L144 314 L186 302 L204 228 Z" fill="#671323" stroke="#12040a" strokeWidth="5" strokeLinejoin="round" />
      <path d="M214 214 L256 314 L214 302 L196 228 Z" fill="#671323" stroke="#12040a" strokeWidth="5" strokeLinejoin="round" />
      <path d="M176 242 L158 296" stroke="#e8dcc8" strokeWidth="2" opacity="0.6" />
      <path d="M224 242 L242 296" stroke="#f7c4d4" strokeWidth="2" opacity="0.6" />

      {/* Sol ve sağ halkalar */}
      <path
        d="M196 190 C150 128 62 122 54 180 C48 230 140 244 196 214 Z"
        fill="#80182a"
        stroke="#12040a"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M204 190 C250 128 338 122 346 180 C352 230 260 244 204 214 Z"
        fill="#80182a"
        stroke="#12040a"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M178 192 C142 150 84 148 76 180 C72 206 138 214 178 202"
        fill="none"
        stroke="#f7c4d4"
        strokeWidth="2.5"
        opacity="0.75"
      />
      <path
        d="M222 192 C258 150 316 148 324 180 C328 206 262 214 222 202"
        fill="none"
        stroke="#f7c4d4"
        strokeWidth="2.5"
        opacity="0.75"
      />
      <path d="M170 194 C140 160 94 158 88 182" fill="none" stroke="#e8dcc8" strokeWidth="1.5" opacity="0.6" />
      <path d="M230 194 C260 160 306 158 312 182" fill="none" stroke="#e8dcc8" strokeWidth="1.5" opacity="0.6" />

      {/* Düğüm */}
      <rect x="182" y="180" width="36" height="40" rx="5" fill="#9a3243" stroke="#12040a" strokeWidth="5" />
      <path d="M190 192 H210" stroke="#f7c4d4" strokeWidth="2" opacity="0.8" />

      <text x={200} y={356} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize={12} fill="#f7c4d4" opacity={0.85}>
        TWEED
      </text>
    </>
  );
}

function FrameArt() {
  return (
    <>
      <rect width="400" height="400" fill="#2a0508" />

      <rect x="76" y="52" width="248" height="296" fill="#6f5121" />
      <rect x="80" y="56" width="240" height="288" fill="#d2a85c" />
      <rect x="88" y="64" width="224" height="272" fill="#a57c39" />
      <rect x="94" y="70" width="212" height="260" fill="#f0d089" opacity="0.5" />
      <rect x="100" y="76" width="200" height="248" fill="#8f6a2e" />
      <rect x="104" y="80" width="192" height="240" fill="#566374" />
      <rect x="104" y="80" width="192" height="240" fill="none" stroke="#1a0306" strokeWidth="2" opacity="0.45" />

      <SparkleMark x={88} y={64} size={12} fill="#f6dfa4" opacity={0.95} />
      <SparkleMark x={312} y={64} size={12} fill="#f6dfa4" opacity={0.95} />
      <SparkleMark x={88} y={336} size={12} fill="#f6dfa4" opacity={0.95} />
      <SparkleMark x={312} y={336} size={12} fill="#f6dfa4" opacity={0.95} />

      <text
        x={200}
        y={188}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={132}
        fontWeight={600}
        fill="#fdeef3"
        opacity={0.92}
      >
        &ldquo;
      </text>
      <text
        x={200}
        y={238}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={19}
        fontWeight={600}
        letterSpacing="0.16em"
        fill="#fdeef3"
      >
        TWEED
      </text>
      <line x1={172} y1={254} x2={228} y2={254} stroke="#fbdce6" strokeWidth="1.2" opacity="0.6" />
      <text
        x={200}
        y={278}
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize={15}
        fontStyle="italic"
        fill="#fbdce6"
        opacity={0.95}
      >
        editoryal
      </text>
    </>
  );
}

function SparkleArt() {
  const gridDots: ReactNode[] = [];
  for (let gx = 24; gx <= 376; gx += 22) {
    for (let gy = 24; gy <= 376; gy += 22) {
      const col = gx / 22;
      const row = gy / 22;
      if (Math.round(col + row) % 3 === 0) {
        gridDots.push(<circle key={`${gx}-${gy}`} cx={gx} cy={gy} r={1.2} fill="#f7c4d4" opacity={0.34} />);
      }
    }
  }

  const arcDots = Array.from({ length: 12 }, (_, index) => {
    const angle = (Math.PI * (index + 0.5)) / 12;
    return (
      <circle
        key={index}
        cx={200 + Math.cos(angle) * 96}
        cy={192 - Math.sin(angle) * 96}
        r={2.3}
        fill="#fbdce6"
        opacity={0.55}
      />
    );
  });

  return (
    <>
      <rect width="400" height="400" fill="#2a0508" />
      {gridDots}
      {arcDots}
      <SparkleMark x={200} y={192} size={128} opacity={0.95} />
      <SparkleMark x={200} y={192} size={64} fill="#fbdce6" />
      <SparkleMark x={200} y={192} size={24} fill="#fdeef3" />
      <SparkleMark x={84} y={96} size={34} fill="#fbdce6" opacity={0.9} />
      <SparkleMark x={320} y={112} size={26} fill="#ec9cb6" opacity={0.9} />
      <SparkleMark x={96} y={308} size={22} fill="#f4ebdd" opacity={0.85} />
      <SparkleMark x={308} y={314} size={30} fill="#fbdce6" opacity={0.9} />
      <SparkleMark x={200} y={344} size={14} fill="#d2a85c" opacity={0.95} />
    </>
  );
}

function TornPaperArt() {
  return (
    <>
      <rect width="400" height="400" fill="#3d0a12" />
      <rect x="0" y="36" width="400" height="30" fill="#100306" opacity="0.6" />
      <rect x="0" y="164" width="400" height="48" fill="#80182a" opacity="0.5" />
      <rect x="0" y="164" width="400" height="2" fill="#e8dcc8" opacity="0.5" />
      <rect x="0" y="296" width="400" height="34" fill="#100306" opacity="0.6" />
      <rect x="0" y="296" width="400" height="2" fill="#f7c4d4" opacity="0.4" />

      {/* Arka kâğıt */}
      <polygon
        points="52,74 88,64 130,72 176,62 224,70 270,63 314,71 348,64 344,110 350,160 342,210 349,262 341,310 346,338 306,330 262,340 214,332 170,341 124,333 84,340 54,332 60,280 52,226 59,172 51,124"
        fill="#dccfbc"
        transform="rotate(-4 200 200)"
      />

      {/* Ön kâğıt */}
      <g transform="rotate(3 200 212)">
        <polygon
          points="42,120 86,110 128,118 174,109 222,117 268,110 312,118 358,111 352,156 359,204 351,252 357,298 350,326 310,318 266,328 218,320 172,329 124,321 82,328 46,318 54,266 45,216 53,166"
          fill="#f4ebdd"
        />
        <rect x="104" y="144" width="192" height="7" fill="#671323" opacity="0.45" />
        <rect x="86" y="160" width="228" height="7" fill="#671323" opacity="0.45" />
        <rect x="118" y="176" width="164" height="7" fill="#671323" opacity="0.45" />
        <text x="200" y="234" textAnchor="middle" fontFamily="var(--font-pixel)" fontSize="26" fill="#2a0508">
          TWEED
        </text>
        <text x="200" y="268" textAnchor="middle" fontFamily="var(--font-script)" fontSize="34" fill="#671323">
          of Tweed
        </text>
        <rect x="110" y="286" width="180" height="6" fill="#671323" opacity="0.4" />
        <rect x="138" y="300" width="124" height="6" fill="#671323" opacity="0.4" />
      </g>

      {/* Bant */}
      <rect x="146" y="96" width="108" height="26" fill="#f7c4d4" opacity="0.8" transform="rotate(-5 200 109)" />
    </>
  );
}

function PhotoStripArt() {
  return (
    <>
      <rect width="400" height="400" fill="#3a0a11" />
      <rect x="0" y="0" width="400" height="8" fill="#671323" />
      <rect x="0" y="392" width="400" height="8" fill="#671323" />

      {/* Arka kart (sol alt) */}
      <g transform="rotate(-13 122 230)">
        <rect x="42" y="138" width="152" height="184" fill="#dccfbc" stroke="#1a0306" strokeWidth="2" />
        <rect x="52" y="148" width="132" height="110" fill="#2a0508" />
        <rect x="92" y="178" width="14" height="14" fill="#f7c4d4" />
        <rect x="106" y="164" width="14" height="28" fill="#f7c4d4" />
        <rect x="120" y="164" width="14" height="42" fill="#f7c4d4" />
        <rect x="134" y="178" width="14" height="14" fill="#f7c4d4" />
        <text x="118" y="298" textAnchor="middle" fontFamily="var(--font-script)" fontSize="21" fill="#2a0508">
          @tweed
        </text>
      </g>

      {/* Sol üst kart */}
      <g transform="rotate(-5 160 158)">
        <rect x="86" y="48" width="148" height="182" fill="#f4ebdd" stroke="#1a0306" strokeWidth="2" />
        <rect x="96" y="58" width="128" height="108" fill="#671323" />
        <Silhouette cx={160} cy={112} scale={0.9} fill="#f7c4d4" />
        <text x="160" y="210" textAnchor="middle" fontFamily="var(--font-script)" fontSize="21" fill="#2a0508">
          @weavers
        </text>
      </g>

      {/* Sağ kart (önde) */}
      <g transform="rotate(7 270 192)">
        <rect x="196" y="100" width="148" height="182" fill="#fbdce6" stroke="#1a0306" strokeWidth="2" />
        <rect x="206" y="110" width="128" height="108" fill="#2a0508" />
        <rect x="206" y="134" width="128" height="16" fill="#80182a" opacity="0.9" />
        <rect x="236" y="110" width="16" height="108" fill="#80182a" opacity="0.85" />
        <rect x="290" y="110" width="4" height="108" fill="#e8dcc8" opacity="0.6" />
        <rect x="206" y="176" width="128" height="4" fill="#f7c4d4" opacity="0.65" />
        <Silhouette cx={272} cy={164} scale={0.72} fill="#f4ebdd" />
        <text x="270" y="262" textAnchor="middle" fontFamily="var(--font-script)" fontSize="21" fill="#2a0508">
          @tweed
        </text>
        <PaperclipMark x={300} y={74} rotate={-32} />
      </g>
    </>
  );
}

function CheckerArt() {
  const size = 7;
  const cell = 44;
  const origin = 46;
  const squares: ReactNode[] = [];
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      const dark = (row + col) % 2 === 0;
      squares.push(
        <rect
          key={`${row}-${col}`}
          x={origin + col * cell}
          y={origin + row * cell}
          width={cell}
          height={cell}
          fill={dark ? "#671323" : "#f4ebdd"}
        />,
      );
    }
  }

  return (
    <>
      <rect width="400" height="400" fill="#2a0508" />
      {squares}
      <rect x="42" y="42" width="316" height="316" fill="none" stroke="#f7c4d4" strokeWidth="3" />
      <rect x="168" y="168" width="64" height="64" fill="#2a0508" stroke="#f7c4d4" strokeWidth="2" />
      <text x="200" y="212" textAnchor="middle" fontFamily="var(--font-pixel)" fontSize="28" fill="#f7c4d4">
        T
      </text>
      <SparkleMark x={42} y={42} size={18} fill="#fbdce6" />
      <SparkleMark x={358} y={42} size={18} fill="#fbdce6" />
      <SparkleMark x={42} y={358} size={18} fill="#fbdce6" />
      <SparkleMark x={358} y={358} size={18} fill="#fbdce6" />
    </>
  );
}

const VARIANT_ART: Record<DesignArtVariant, () => ReactNode> = {
  thread: ThreadArt,
  "pixel-heart": PixelHeartArt,
  bow: BowArt,
  frame: FrameArt,
  sparkle: SparkleArt,
  "torn-paper": TornPaperArt,
  "photo-strip": PhotoStripArt,
  checker: CheckerArt,
};

/**
 * Topluluk tasarımları için prosedürel SVG kapak (kare).
 * Tamamen kodla çizilir; harici görsel gerektirmez.
 */
export function DesignArt({ variant, title, decorative = false, className }: DesignArtProps) {
  const Art = VARIANT_ART[variant];
  const label = title ?? DEFAULT_TITLES[variant];

  return (
    <svg
      viewBox="0 0 400 400"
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
