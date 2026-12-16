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

/** Henüz yayınlanmış sayı yok; ilk sayı bilgileri gelince buraya ekleyin. */
export const issues: Issue[] = [];

/** Güncel sayı (status === "current") — bulunamazsa ilk sayı, o da yoksa undefined. */
export const currentIssue: Issue | undefined = issues.find((issue) => issue.status === "current") ?? issues[0];

/** Arşiv sayıları (güncel olmayanlar). */
export const archiveIssues: Issue[] = issues.filter((issue) => issue.status === "archive");
