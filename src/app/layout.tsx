import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Pinyon_Script, Press_Start_2P } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/content/site";
import "./globals.css";

/* --------------------------------------------------------------------------
   Fontlar (next/font/google) — CSS değişkenleri globals.css'teki
   --font-pixel / --font-script / --font-serif token'larına bağlanır.
   "latin-ext" alt kümesi Türkçe karakterleri (ı İ ş Ş ğ Ğ) içerir.
   -------------------------------------------------------------------------- */
const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-press-start",
  display: "swap",
});

const pinyon = Pinyon_Script({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-pinyon",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: "variable",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-cormorant",
  display: "swap",
});

// Üretim adresi: NEXT_PUBLIC_SITE_URL → Vercel'in üretim alan adı → canlı alan adı.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://tweed.balogrenci.org");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TWEED — What is TWEED?",
    template: "%s — TWEED",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "TWEED",
    "öğrenci dergisi",
    "editoryal dergi",
    "bağımsız yayın",
    "tartan",
    "tasarım topluluğu",
    "Yağmur Kepenek",
    "Mete Topraklı",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: siteConfig.name,
    title: "TWEED — What is TWEED?",
    description: siteConfig.description,
    images: [
      {
        url: "/media/moodboard.jpg",
        width: 1170,
        height: 1542,
        alt: "TWEED moodboard: bordo tartan zemin, pembe piksel yazılar ve fotoğraf kartları",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TWEED — What is TWEED?",
    description: siteConfig.description,
    images: ["/media/moodboard.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#2a0508",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${pressStart.variable} ${pinyon.variable} ${cormorant.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-maroon-950 font-serif text-cream antialiased">
        <a href="#icerik" className="skip-link">
          İçeriğe geç
        </a>
        <SiteHeader />
        <main id="icerik" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
