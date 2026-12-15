import type { Metadata } from "next";
import { NoteBoard } from "@/components/note-board";
import { formatNoteDate } from "@/components/note-card";
import type { NoteWallItem } from "@/components/note-card";
import { OrnamentRule } from "@/components/decorations";
import { PixelHeading } from "@/components/pixel-heading";
import { PlaidSection } from "@/components/plaid-section";
import { getBoardNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Pano",
  description:
    "TWEED topluluk panosu: kısa bir not bırak, başkalarının panoya astığı notlara göz at.",
  alternates: { canonical: "/pano" },
};

/**
 * /pano — topluluk panosu.
 *
 * Notlar `getBoardNotes()` içindeki `"use cache"` fonksiyonundan gelir; sayfa
 * derleme sırasında statik olarak önceden oluşturulur (SSG). Yeni not
 * eklendiğinde `/api/notes` POST yanıtı `revalidateTag` + `revalidatePath("/pano")`
 * ile bu sayfayı ve veri önbelleğini geçersiz kılar. Tarih etiketleri burada,
 * sabit tr-TR / Europe/Istanbul biçimiyle sunucuda hazırlanır.
 */
export default async function PanoPage() {
  const result = await getBoardNotes();
  const storeUnavailable = !result.ok;
  const notes: NoteWallItem[] = result.ok
    ? result.notes.map((note) => ({
        id: note.id,
        name: note.name,
        body: note.body,
        createdAt: note.createdAt,
        dateLabel: formatNoteDate(note.createdAt),
      }))
    : [];

  return (
    <PlaidSection
      shade="soft"
      className="border-b border-maroon-950/60"
      aria-labelledby="pano-baslik"
    >
      <header className="max-w-3xl">
        <p className="eyebrow">Topluluk panosu</p>
        <PixelHeading
          as="h1"
          id="pano-baslik"
          size="xl"
          accent="bir not bırak"
          className="mt-5"
        >
          Pano
        </PixelHeading>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream-dim sm:text-xl">
          TWEED panosu kısa notlar için ortak bir duvar: bir selam bırak, bir
          dize paylaş ya da aklından geçeni yaz. İsimsiz de olur.
        </p>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-pink-200/85">
          Notlar 2–240 karakter arasında olmalı; bağlantı (link) paylaşılamaz.
        </p>
        <OrnamentRule className="mt-6" />
      </header>

      <div className="mt-12 sm:mt-14">
        <NoteBoard initialNotes={notes} storeUnavailable={storeUnavailable} />
      </div>
    </PlaidSection>
  );
}
