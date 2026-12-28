/**
 * Site geneli yapılandırma — tek doğruluk kaynağı.
 *
 * İçerik ekibi bu dosyayı düzenleyerek site genelindeki adları, bağlantıları
 * ve iletişim bilgilerini güncelleyebilir.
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
  /** Kullanıcıya görünen değer: "@tweedmagazine", e-posta adresi vb. */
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
  /**
   * Tasarım gönderim formu bağlantısı (başvurudan ayrı Google Form).
   * Boş bırakılırsa site "Form yakında" durumunu ve Instagram DM yönlendirmesini gösterir.
   */
  designFormUrl: string;
  socials: SocialLink[];
  nav: NavLink[];
}

export const siteConfig: SiteConfig = {
  name: "TWEED",
  tagline: "Öğrencilerin dokuduğu editoryal dergi",
  description:
    "TWEED; Yağmur Kepenek ve Mete Topraklı’nın kurduğu, öğrencilerin yazılarını, tasarımlarını ve fikirlerini bir araya getiren bağımsız editoryal dergi ve topluluktur.",
  email: "tweedmagazinee@gmail.com",
  // Boş dize: "/basvuru" sayfası "form yakında" durumunu gösterir.
  googleFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLScb_Q9-NulMWe1IV4IVXzhD8nsPo9ABYygndgevsuM3UJudyg/viewform",
  // Tasarım gönderimi için ayrı form hazır olduğunda bağlantıyı buraya ekleyin.
  designFormUrl: "",
  socials: [
    {
      kind: "instagram",
      label: "Instagram — TWEED",
      handle: "@tweedmagazine",
      url: "https://www.instagram.com/tweedmagazine/",
    },
    {
      kind: "instagram",
      label: "Instagram — Yağmur",
      handle: "@ygamue",
      url: "https://www.instagram.com/ygamue/",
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
      handle: "tweedmagazinee@gmail.com",
      url: "mailto:tweedmagazinee@gmail.com",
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

/** Tasarım gönderim formu yayında mı? */
export function isDesignFormOpen(config: Pick<SiteConfig, "designFormUrl"> = siteConfig): boolean {
  return config.designFormUrl.trim().length > 0;
}
