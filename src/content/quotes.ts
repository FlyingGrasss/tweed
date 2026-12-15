/**
 * Moodboard alıntıları.
 *
 * `text` alanı alıntının özgün dilindedir (İngilizce alıntılar çevrilmeden
 * korunur). `variant` alanı QuoteFrame bileşeninde hangi sunumun
 * kullanılacağını belirler: "plain" açık serif alıntı, "framed" yaldızlı çerçeve.
 */

export type QuoteVariant = "plain" | "framed";

export interface Quote {
  id: string;
  text: string;
  attribution: string;
  /** İsteğe bağlı bağlam etiketi; örn. "Editoryal". */
  context?: string;
  variant: QuoteVariant;
}

export const quotes: Quote[] = [
  {
    id: "vivienne-westwood",
    text: "I’m not trying to do something different, I’m trying to do the same thing in a different way.",
    attribution: "Vivienne Westwood",
    variant: "plain",
  },
  {
    id: "george-orwell",
    text: "Perhaps one did not want to be loved so much as to be understood.",
    attribution: "George Orwell",
    variant: "plain",
  },
  {
    id: "hukumet-yapay-zeka",
    text: "Hükümet inanır ki, yapay zekanın sanatta yeri yoktur.",
    // Moodboard'da yaldızlı çerçevenin içinde imzasız yer alır; TWEED editoryal
    // söylemi olarak "TWEED" atfedildi. TODO: Farklı bir kaynak varsa güncelleyin.
    attribution: "TWEED",
    context: "Editoryal",
    variant: "framed",
  },
];
