import { ApplicationPanel } from "@/components/apply-panel";
import { Sparkle, Tape } from "@/components/decorations";
import { PixelHeading } from "@/components/pixel-heading";
import { PlaidSection } from "@/components/plaid-section";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Başvur",
  description:
    "TWEED ekibine katıl: yazar, çizer, tasarımcı ya da editör olarak başvur; başvuru formu ve DM üzerinden katılım bilgileri.",
  path: "/basvuru",
});

const ROLES = [
  {
    key: "yazar",
    title: "Yazar",
    note: "Deneme, inceleme, röportaj ya da kısa kurmaca — kendi sesinle yazdığın metinler.",
  },
  {
    key: "cizer",
    title: "Çizer",
    note: "İllüstrasyon, çizgi, kolaj ve görsel denemeler; sayfa kenarlarından kapaklara.",
  },
  {
    key: "tasarimci",
    title: "Tasarımcı",
    note: "Sayfa düzeni, kapak, tipografi ve dijital vitrinin görsel dili.",
  },
  {
    key: "editor",
    title: "Editör",
    note: "Metin düzenleme, son okuma, sayı planı ve yazılarla birlikte çalışmak.",
  },
] as const;

export default function BasvuruPage() {
  return (
    <>
      {/* Giriş */}
      <PlaidSection
        shade="soft"
        aria-labelledby="basvuru-baslik"
        className="border-b border-maroon-950/60"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">Ekibe katıl</p>
            <PixelHeading
              as="h1"
              id="basvuru-baslik"
              size="xl"
              accent="join the Weavers"
              className="mt-5"
            >
              Başvur
            </PixelHeading>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream-dim sm:text-xl">
              TWEED tek kişinin değil, birlikte üreten öğrencilerin dergisi. İlk sayıdan beri her
              yeni iplik bizi biraz daha zenginleştiriyor; seninkini de aramızda görmek isteriz.
            </p>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-cream-dim/85">
              Deneyim şart değil — düzenli üretmeye istekli olmak yeter. Hangi alanda katılmak
              istediğini seç, gerisini birlikte planlarız.
            </p>
          </div>

          {/* Dekoratif "call for contributors" posteri */}
          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px]">
            <div
              aria-hidden="true"
              className="paper relative rotate-[2deg] rounded-[3px] p-6 shadow-tile sm:p-7"
            >
              <Tape
                tone="pink"
                className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 -rotate-3"
              />
              <p className="font-pixel text-[0.55rem] leading-[1.8] text-maroon-700 uppercase">
                Call for contributors
              </p>
              <p className="mt-3 font-script text-[2.6rem] leading-[0.95] text-maroon-950">
                TWEED
                <br />
                arıyor
              </p>
              <ul className="mt-5 space-y-2 border-t border-maroon-950/15 pt-4 font-serif text-[1.05rem] font-semibold text-maroon-900">
                {ROLES.map((role) => (
                  <li key={role.key} className="flex items-center gap-2.5">
                    <Sparkle className="h-2.5 w-2.5 text-maroon-500" />
                    {role.title}
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-script text-[1.5rem] leading-none text-maroon-700">
                seni de bekliyoruz
              </p>
            </div>
          </div>
        </div>
      </PlaidSection>

      {/* Roller */}
      <section
        aria-labelledby="roller-baslik"
        className="relative isolate overflow-hidden bg-maroon-900"
      >
        <span
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 -z-10"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">Kimi arıyoruz?</p>
            <PixelHeading
              as="h2"
              id="roller-baslik"
              size="lg"
              accent="dört alan, tek ekip"
              className="mt-4"
            >
              Hangi iplik senin?
            </PixelHeading>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-cream-dim">
              Derginin her sayısı farklı işlerden oluşuyor. Aşağıdaki alanlardan biri sana
              uyuyorsa başvurunda onu belirtmen yeterli.
            </p>
          </div>

          <div className="relative mt-12">
            <Tape className="absolute -top-3 left-8 z-10 -rotate-6 sm:left-12" />
            <div className="paper relative rounded-[3px] p-6 shadow-card sm:p-10">
              <ul className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-9">
                {ROLES.map((role, index) => (
                  <li
                    key={role.key}
                    className={cn(
                      "border-t border-maroon-950/15 pt-5",
                      index === 0 && "border-t-0 pt-0",
                      index === 1 && "sm:border-t-0 sm:pt-0",
                    )}
                  >
                    <span className="font-pixel text-[0.6rem] leading-none text-maroon-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2.5 font-serif text-[1.65rem] leading-tight font-bold text-maroon-950">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-[1.03rem] leading-relaxed text-maroon-900/85">
                      {role.note}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-maroon-950/15 pt-4 font-script text-[1.45rem] leading-none text-maroon-700">
                hangisi olursa olsun, önce merhaba de
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Başvuru formu / çok yakında paneli */}
      <ApplicationPanel />
    </>
  );
}
