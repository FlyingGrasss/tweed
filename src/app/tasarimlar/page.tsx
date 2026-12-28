import { DesignSubmissionPanel } from "@/components/apply-panel";
import { DesignsGallery } from "@/components/designs-gallery";
import { PixelHeading } from "@/components/pixel-heading";
import { PlaidSection } from "@/components/plaid-section";
import { designs } from "@/content/designs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Tasarımlar",
  description:
    "TWEED topluluk vitrini: öğrencilerin gönderdiği kapak denemeleri, illüstrasyonlar, kolajlar, tipografi işleri ve deneysel tasarımlar.",
  path: "/tasarimlar",
});

export default function TasarimlarPage() {
  return (
    <>
      {/* Giriş */}
      <PlaidSection
        shade="soft"
        aria-labelledby="tasarimlar-baslik"
        className="border-b border-maroon-950/60"
      >
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">Topluluk vitrini</p>
            <PixelHeading
              as="h1"
              id="tasarimlar-baslik"
              size="xl"
              accent="by the community"
              className="mt-5"
            >
              Tasarımlar
            </PixelHeading>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream-dim sm:text-xl">
              Bu vitrin TWEED topluluğunun: öğrencilerin gönderdiği kapak denemeleri,
              illüstrasyonlar, kolajlar, tipografi işleri ve daha fazlası. Her iş, sahibinin kısa
              notuyla birlikte sergilenir.
            </p>
          </div>
          <div>
            <p className="text-[1.02rem] leading-relaxed text-cream-dim/85">
              {designs.length > 0 ? (
                <>
                  Vitrinde şu an{" "}
                  <strong className="font-semibold text-pink-100">
                    {designs.length} tasarım
                  </strong>{" "}
                  var. Sen de kendi işini eklemek istersen sayfanın altındaki “Tasarımını gönder”
                  bölümüne göz at.
                </>
              ) : (
                <>
                  Vitrin şu an boş. İlk topluluk tasarımları çok yakında burada olacak; sen de
                  kendi işini eklemek istersen sayfanın altındaki “Tasarımını gönder” bölümüne göz
                  at.
                </>
              )}
            </p>
          </div>
        </div>
      </PlaidSection>

      {/* Galeri */}
      <section
        aria-labelledby="vitrin-baslik"
        className="relative isolate overflow-hidden bg-maroon-900"
      >
        <span
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 -z-10"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Seçki</p>
              <h2
                id="vitrin-baslik"
                className="mt-3 font-serif text-[2rem] leading-tight font-bold text-cream sm:text-[2.4rem]"
              >
                Vitrindeki işler
              </h2>
            </div>
            {designs.length > 0 ? (
              <p className="max-w-xs text-sm leading-relaxed text-cream-dim/75 sm:text-right">
                {designs.length} topluluk tasarımı — her biri kendi kâğıdında, kendi notuyla.
              </p>
            ) : null}
          </div>

          {designs.length > 0 ? (
            <div className="mt-10 sm:mt-12">
              <DesignsGallery designs={designs} />
            </div>
          ) : (
            <p className="mt-10 max-w-xl border border-dashed border-pink-300/35 px-5 py-6 text-[1.05rem] leading-relaxed text-cream-dim">
              Vitrin henüz boş. İlk topluluk tasarımları çok yakında burada sergilenecek.
            </p>
          )}
        </div>
      </section>

      {/* Tasarımını gönder */}
      <DesignSubmissionPanel />
    </>
  );
}
