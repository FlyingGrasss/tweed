/**
 * Dergi sayıları.
 *
 * `status: "current"` güncel sayıyı, `status: "archive"` geçmiş/arşiv
 * sayılarını temsil eder. `pdfUrl` boşken arayüz "PDF henüz yayında değil"
 * durumunu göstermelidir. Yeni sayı eklendiğinde eski güncel sayının
 * `status` değerini "archive" yapın.
 */

/** CoverArt bileşeninin desteklediği kapak kompozisyonları. */
export const COVER_VARIANTS = ["what-is-tweed", "weavers", "frame", "tartan"] as const;
export type CoverVariant = (typeof COVER_VARIANTS)[number];

export type IssueStatus = "current" | "archive";

export interface Issue {
  id: string;
  /** URL için kısa ad; örn. "sayi-01". */
  slug: string;
  number: number;
  /** Sayı numarasının görünen hali: "Sayı 01". */
  numberLabel: string;
  title: string;
  /** Mevsim / dönem etiketi: "İlkbahar 2026". */
  season: string;
  /** ISO tarih (YYYY-MM-DD); sıralama ve <time> için. */
  date: string;
  teaser: string;
  coverVariant: CoverVariant;
  /** PDF bağlantısı. Boş dize: PDF henüz eklenmedi. */
  pdfUrl: string;
  status: IssueStatus;
}

export const issues: Issue[] = [
  {
    id: "issue-01",
    slug: "sayi-01",
    number: 1,
    numberLabel: "Sayı 01",
    // TODO: Sayı adları ve tanıtım metinleri yer tutucudur.
    title: "İlk İplik",
    season: "İlkbahar 2026",
    date: "2026-04-15",
    teaser:
      "TWEED’in açılış sayısı: “What is TWEED?” sorusuyla başlayan, öğrencilerin sesini ve tasarımını tanıştıran ilk derleme.",
    coverVariant: "what-is-tweed",
    pdfUrl: "",
    status: "current",
  },
  {
    id: "issue-02",
    slug: "sayi-02",
    number: 2,
    numberLabel: "Sayı 02",
    title: "Kırmızı Çizgi",
    season: "Güz 2026",
    date: "2026-10-20",
    teaser:
      "Tartan desenin izinde; sınırlar, aidiyet ve gençliğin kendi çizgisini çizmesi üzerine yazılar ve görsel denemeler.",
    coverVariant: "frame",
    pdfUrl: "",
    status: "archive",
  },
  {
    id: "issue-03",
    slug: "sayi-03",
    number: 3,
    numberLabel: "Sayı 03",
    title: "Gece Dikişi",
    season: "Kış 2026",
    date: "2026-12-12",
    teaser:
      "Işıkların söndüğü saatlerde yazılanlar: gece yarısı notları, karanlıkta parlayan pembe piksel denemeleri.",
    coverVariant: "tartan",
    pdfUrl: "",
    status: "archive",
  },
];

/** Güncel sayı (status === "current") — bulunamazsa ilk sayı. */
export const currentIssue: Issue = issues.find((issue) => issue.status === "current") ?? issues[0];

/** Arşiv sayıları (güncel olmayanlar). */
export const archiveIssues: Issue[] = issues.filter((issue) => issue.status === "archive");
