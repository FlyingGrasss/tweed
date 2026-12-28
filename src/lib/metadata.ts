import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

/** Canlı alan adı. `NEXT_PUBLIC_SITE_URL` yalnızca geçersiz kılmak içindir. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tweedmagazine.org";

export const HOME_TITLE = "TWEED — What is TWEED?";

const socialImage = {
  url: "/media/moodboard.jpg",
  width: 1170,
  height: 1542,
  alt: "TWEED moodboard: bordo tartan zemin, pembe piksel yazılar ve fotoğraf kartları",
};

interface PageMetadataInput {
  /** Verilmezse ana sayfa başlığı kullanılır. */
  title?: string;
  description: string;
  path: `/${string}`;
}

/**
 * Sayfa metadata'sı. Next.js `openGraph` ve `twitter` alanlarını yüzeysel
 * birleştirdiği için her sayfa bu nesneleri eksiksiz döndürür.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const fullTitle = title ? `${title} — TWEED` : HOME_TITLE;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [socialImage],
    },
  };
}
