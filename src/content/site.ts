/**
 * Site geneli yapılandırma — tek doğruluk kaynağı.
 *
 * İçerik ekibi bu dosyayı düzenleyerek site genelindeki adları, bağlantıları
 * ve iletişim bilgilerini güncelleyebilir. `TODO` işaretli alanlar geçici
 * yer tutucudur; gerçek değerlerle değiştirilmelidir.
 */

/** Üst menüdeki ve alt bilgideki gezinme bağlantıları. */
export interface NavLink {
  href: string;
  label: string;
}

export type SocialKind = "instagram" | "email" | "other";

/** Alt bilgide listelenen sosyal / iletişim bağlantısı. */
export interface SocialLink {
  kind: SocialKind;
  label: string;
  /** Kullanıcıya görünen değer: "@yyamuoe", e-posta adresi vb. */
  handle: string;
  url: string;
}

export interface SiteConfig {
  name: string;
  /** Kısa slogan; başlık ve alt bilgide kullanılır. */
  tagline: string;
  /** Meta açıklaması ve giriş metinleri için 1-2 cümlelik tanıtım. */
  description: string;
  email: string;
  /**
   * Başvuru formu bağlantısı (Google Form).
   * Boş bırakılırsa site "Başvuru formu çok yakında" durumunu gösterir.
   */
  googleFormUrl: string;
  socials: SocialLink[];
  nav: NavLink[];
}

export const siteConfig: SiteConfig = {
  name: "TWEED",
  tagline: "Öğrencilerin dokuduğu editoryal dergi",
  description:
    "TWEED; Yağmur Kepenek ve Mete Topraklı’nın kurduğu, öğrencilerin yazılarını, tasarımlarını ve fikirlerini bir araya getiren bağımsız editoryal dergi ve topluluktur.",
  // TODO: Gerçek e-posta adresiyle değiştirin (şu an bilinçli bir yer tutucu).
  email: "merhaba@tweed.example",
  // TODO: Google Form hazır olduğunda bağlantıyı buraya ekleyin.
  // Boş dize: "/basvuru" sayfası "form yakında" durumunu gösterir.
  googleFormUrl: "",
  socials: [
    // TODO: Hesaplar netleşince bağlantıları doğrulayın.
    {
      kind: "instagram",
      label: "Instagram — Yağmur",
      handle: "@yyamuoe",
      url: "https://www.instagram.com/yyamuoe/",
    },
    {
      kind: "instagram",
      label: "Instagram — Mete",
      handle: "@metetopraklii",
      url: "https://www.instagram.com/metetopraklii/",
    },
    {
      kind: "email",
      label: "E-posta",
      handle: "merhaba@tweed.example",
      url: "mailto:merhaba@tweed.example",
    },
  ],
  nav: [
    { href: "/", label: "What is TWEED?" },
    { href: "/dergi", label: "Dergi" },
    { href: "/tasarimlar", label: "Tasarımlar" },
    { href: "/pano", label: "Pano" },
    { href: "/basvuru", label: "Başvur" },
    { href: "/iletisim", label: "Bize Ulaş" },
  ],
};

/**
 * Başvuru formu yayında mı?
 * `googleFormUrl` boş olduğu sürece false döner; arayüzler bu değere göre
 * "çok yakında" veya etkin bağlantı durumunu göstermelidir.
 */
export function isApplicationFormOpen(config: Pick<SiteConfig, "googleFormUrl"> = siteConfig): boolean {
  return config.googleFormUrl.trim().length > 0;
}
