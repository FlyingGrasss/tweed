/**
 * TWEED'in kurucuları — "the Weavers".
 *
 * Biyografiler yer tutucudur; gerçek metinlerle değiştirilmek üzere
 * kısa ve düzenlenebilir tutulmuştur.
 */

export interface Weaver {
  /** URL ve React anahtarları için sabit kimlik. */
  id: string;
  name: string;
  /** Instagram kullanıcı adı (başında @ ile). */
  handle: string;
  instagramUrl: string;
  /** Kısa görev / rol etiketi. */
  role: string;
  /** Kart üzerinde görünen 1-2 cümlelik Türkçe tanıtım. */
  bio: string;
  /**
   * PhotoCard fotoğrafı. Boş bırakılırsa prosedürel yer tutucu portre çizilir.
   * Örn. "/media/weavers/yagmur.jpg"
   */
  photoSrc: string;
  /** Fotoğrafın alternatif metni. */
  photoAlt: string;
  /** Polaroid kartın eğimi (derece). */
  tilt: number;
}

export const weavers: Weaver[] = [
  {
    id: "yagmur-kepenek",
    name: "Yağmur Kepenek",
    handle: "@yyamuoe",
    instagramUrl: "https://www.instagram.com/yyamuoe/",
    role: "Kurucu & Editör",
    // TODO: Gerçek biyografiyle değiştirin.
    bio: "TWEED’in kelimelerini dokuyan editör. Yazıları, röportajları ve sayıların içeriğini bir araya getiriyor.",
    photoSrc: "",
    photoAlt: "Yağmur Kepenek’in fotoğrafı",
    tilt: -3,
  },
  {
    id: "mete-toprakli",
    name: "Mete Topraklı",
    handle: "@metetopraklii",
    instagramUrl: "https://www.instagram.com/metetopraklii/",
    role: "Kurucu & Tasarım",
    // TODO: Gerçek biyografiyle değiştirin.
    bio: "TWEED’in görsel dilini kuran tasarımcı. Sayfa düzenleri, kapaklar ve dijital vitrin onun ellerinden çıkıyor.",
    photoSrc: "",
    photoAlt: "Mete Topraklı’nın fotoğrafı",
    tilt: 4,
  },
];
