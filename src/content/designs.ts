/**
 * Topluluk tasarım başvuruları — "Tasarımlar" vitrini.
 *
 * Henüz gönderilmiş topluluk tasarımı yok. Her kayıt `DesignArt` bileşeniyle
 * prosedürel bir SVG kapak olarak çizilir; `art` alanı hangi görsel varyantın
 * kullanılacağını belirler. Gerçek başvurular geldikçe bu listeyi güncelleyin.
 */

/** DesignArt bileşeninin desteklediği görsel varyantlar. */
export const DESIGN_ART_VARIANTS = [
  "thread",
  "pixel-heart",
  "bow",
  "frame",
  "sparkle",
  "torn-paper",
  "photo-strip",
  "checker",
] as const;
export type DesignArtVariant = (typeof DESIGN_ART_VARIANTS)[number];

export interface DesignSubmission {
  id: string;
  /** URL için kısa ad; örn. "kirmizi-iplik". */
  slug: string;
  title: string;
  /** Tasarımı gönderen kişi. */
  author: string;
  /** Tasarımcının kısa notu. */
  note: string;
  /** ISO tarih (YYYY-MM-DD). */
  date: string;
  art: DesignArtVariant;
}

/** İlk topluluk tasarımları seçildikçe buraya eklenir. */
export const designs: DesignSubmission[] = [];
