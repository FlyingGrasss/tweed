import Link from "next/link";
import { CoverArt } from "@/components/cover-art";
import { OrnamentRule, Tape } from "@/components/decorations";
import {
  ArchiveIssueCard,
  CurrentIssueFeature,
} from "@/components/issue-showcase";
import { PixelHeading } from "@/components/pixel-heading";
import { PlaidSection } from "@/components/plaid-section";
import { archiveIssues, currentIssue, issues } from "@/content/issues";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Dergi",
  description:
    "TWEED’in güncel sayısı, geçmiş sayıları ve PDF yayınları: öğrencilerin yazılarından ve tasarımlarından oluşan editoryal sayılar.",
  path: "/dergi",
});

export default function DergiPage() {
  return (
    <>
      {/* Giriş */}
      <PlaidSection
        shade="soft"
        aria-labelledby="dergi-baslik"
        className="border-b border-maroon-950/60"
      >
        <div className="max-w-3xl">
          <p className="eyebrow">TWEED yayınları</p>
          <PixelHeading
            as="h1"
            id="dergi-baslik"
            size="xl"
            accent="sayı sayı dokundu"
            className="mt-5"
          >
            Dergi
          </PixelHeading>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream-dim sm:text-xl">
            TWEED’in her sayısı bir tema etrafında buluşan yazılar, söyleşiler ve görsel
            denemelerden oluşur. İlk sayı yayına hazır olduğunda burada yerini alacak; sonraki
            sayılar da arşivde birikecek.
          </p>
          <p className="mt-4 max-w-2xl text-[1.02rem] leading-relaxed text-cream-dim/80">
            Sayı adları, kapaklar ve yayın takvimi editoryal ekiple birlikte netleşiyor; PDF’ler
            yayına hazır oldukça ilgili sayının yanında yer alacak.
          </p>
        </div>
      </PlaidSection>

      {/* Güncel sayı */}
      <section
        aria-labelledby="guncel-sayi-baslik"
        className="relative isolate overflow-hidden bg-maroon-900"
      >
        <span
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 -z-10"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          {currentIssue ? (
            <CurrentIssueFeature issue={currentIssue} />
          ) : (
            <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px]">
                <Tape className="absolute -top-3 left-8 z-10 -rotate-6" />
                <div className="-rotate-2 shadow-tile">
                  <CoverArt variant="what-is-tweed" decorative />
                </div>
              </div>
              <div>
                <p className="eyebrow">Güncel sayı · çok yakında</p>
                <PixelHeading
                  as="h2"
                  id="guncel-sayi-baslik"
                  size="xl"
                  accent="ilk sayı yolda"
                  className="mt-4"
                >
                  Sayı 01
                </PixelHeading>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream-dim sm:text-xl">
                  TWEED’in ilk sayısı hazırlanıyor. Sayı adı, kapağı ve PDF’i yayına hazır
                  olduğunda burada yerini alacak.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Arşiv */}
      <section
        id="arsiv"
        aria-labelledby="arsiv-baslik"
        className="relative isolate scroll-mt-24 overflow-hidden border-t border-pink-300/10 bg-maroon-950"
      >
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">Arşiv</p>
              <PixelHeading
                as="h2"
                id="arsiv-baslik"
                size="lg"
                accent="geçmiş sayılar"
                className="mt-4"
              >
                The Archive
              </PixelHeading>
              <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-cream-dim">
                {archiveIssues.length > 0
                  ? "Önceki sayılar burada birikiyor. Her sayının kapağına ve tanıtımına göz atabilir, PDF’i yayındaysa açabilirsin."
                  : "İlk sayının ardından geçmiş sayılar burada birikmeye başlayacak."}
              </p>
            </div>
            <p className="text-sm tracking-[0.06em] text-cream-dim/75">
              {issues.length > 0
                ? `${issues.length} sayı · ${archiveIssues.length} arşivde`
                : "Henüz yayınlanmış sayı yok"}
            </p>
          </div>

          {archiveIssues.length > 0 ? (
            <div className="mt-12 grid gap-14 sm:grid-cols-2 sm:gap-10 lg:gap-14">
              {archiveIssues.map((issue, index) => (
                <ArchiveIssueCard key={issue.id} issue={issue} index={index} />
              ))}
            </div>
          ) : (
            <p className="mt-10 max-w-xl border border-dashed border-pink-300/35 px-5 py-6 text-[1.05rem] leading-relaxed text-cream-dim">
              Arşiv henüz boş. Yeni sayılar yayınlandıkça burada birikecek.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <PlaidSection
        shade="strong"
        aria-labelledby="dergi-cta-baslik"
        className="border-t border-maroon-950/60"
      >
        <div className="mx-auto max-w-2xl text-center">
          <OrnamentRule className="mx-auto flex w-full justify-center" />
          <p className="eyebrow mt-6">Bir sonraki sayı</p>
          <PixelHeading
            as="h2"
            id="dergi-cta-baslik"
            size="lg"
            align="center"
            accent="senin ipliğinle"
            className="mt-4"
          >
            Sayfada yer al
          </PixelHeading>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream-dim">
            Yazın, çizimin ya da tasarımınla bir sonraki sayıda olmak ister misin? Başvur
            sayfasından ekibe katıl ya da tasarımını topluluk vitrinine gönder.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/basvuru" className="btn btn-pink">
              Başvur
            </Link>
            <Link href="/tasarimlar" className="btn btn-outline">
              Tasarımlara göz at
            </Link>
          </div>
        </div>
      </PlaidSection>
    </>
  );
}
