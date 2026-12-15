/**
 * Topluluk tasarım başvuruları — "Tasarımlar" vitrini.
 *
 * Kayıtlar yer tutucudur. Her kayıt `DesignArt` bileşeniyle prosedürel bir
 * SVG kapak olarak çizilir; `art` alanı hangi görsel varyantın kullanılacağını
 * belirler. Gerçek başvurular geldikçe bu listeyi güncelleyin.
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
  /** Tasarımı gönderen kişi (yer tutucu adlar). */
  author: string;
  /** Tasarımcının kısa notu. */
  note: string;
  /** ISO tarih (YYYY-MM-DD). */
  date: string;
  art: DesignArtVariant;
}

export const designs: DesignSubmission[] = [
  {
    id: "design-01",
    slug: "kirmizi-iplik",
    title: "Kırmızı İplik",
    author: "Deniz Aksoy",
    note: "Tartan desenini yalnızca çizgilerle yeniden kurmak istedim; her çizgi bir bağ.",
    date: "2026-11-03",
    art: "thread",
  },
  {
    id: "design-02",
    slug: "piksel-kalp",
    title: "Piksel Kalp",
    author: "Ece Yıldırım",
    note: "Aşırı net hatırlanan bir duygu: sekiz bit, otuz iki kare.",
    date: "2026-11-08",
    art: "pixel-heart",
  },
  {
    id: "design-03",
    slug: "fiyonk",
    title: "Fiyonk",
    author: "Kerem Şahin",
    note: "Moodboard’daki kırmızı fiyonkun kâğıttan kesilmiş hali.",
    date: "2026-11-12",
    art: "bow",
  },
  {
    id: "design-04",
    slug: "cerceveli-cumle",
    title: "Çerçeveli Cümle",
    author: "Zeynep Çelik",
    note: "Bir cümleyi yaldızlı çerçeveye koyunca daha mı doğru görünüyor?",
    date: "2026-11-17",
    art: "frame",
  },
  {
    id: "design-05",
    slug: "yildiz-tozu",
    title: "Yıldız Tozu",
    author: "Ada Güneş",
    note: "Pembe piksel parıltılarıyla doldurulmuş koyu bir gökyüzü.",
    date: "2026-11-21",
    art: "sparkle",
  },
  {
    id: "design-06",
    slug: "yirtik-sayfa",
    title: "Yırtık Sayfa",
    author: "Mert Öztürk",
    note: "Derginin yırtılmış bir sayfasından geriye kalanlar.",
    date: "2026-11-26",
    art: "torn-paper",
  },
  {
    id: "design-07",
    slug: "fotografci-seridi",
    title: "Fotoğrafçı Şeridi",
    author: "İrem Arslan",
    note: "Üç kare, iki ataş ve biraz fazla nostalji.",
    date: "2026-12-01",
    art: "photo-strip",
  },
  {
    id: "design-08",
    slug: "kontrol-panosu",
    title: "Kontrol Panosu",
    author: "Can Aydın",
    note: "Bordo ve krem damalı desenle ritim denemesi.",
    date: "2026-12-06",
    art: "checker",
  },
];
