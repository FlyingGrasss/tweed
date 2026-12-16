import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CoverArt } from "@/components/cover-art";
import { DateStamp } from "@/components/date-stamp";
import { DesignArt } from "@/components/design-art";
import { OrnamentRule, Sparkle, Tape } from "@/components/decorations";
import { PhotoCard } from "@/components/photo-card";
import { PixelHeading } from "@/components/pixel-heading";
import { PlaidSection } from "@/components/plaid-section";
import { QuoteFrame } from "@/components/quote-frame";
import { designs } from "@/content/designs";
import { archiveIssues, currentIssue } from "@/content/issues";
import { quotes } from "@/content/quotes";
import { isApplicationFormOpen, siteConfig } from "@/content/site";
import { weavers } from "@/content/weavers";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: { absolute: "TWEED — What is TWEED?" },
  description: siteConfig.description,
};

const TEXT_LINK_CLASS =
  "text-[0.8rem] font-bold tracking-[0.16em] text-pink-200 uppercase underline decoration-pink-300/40 underline-offset-[6px] transition-colors hover:text-pink-100 hover:decoration-pink-200";

const PANO_NOTE_WORDS = ["selam", "bir öneri", "küçük bir soru"] as const;

export default function HomePage() {
  const formOpen = isApplicationFormOpen();
  const latestDesigns = [...designs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const framedQuote = quotes.find((quote) => quote.variant === "framed");
  const plainQuotes = quotes.filter((quote) => quote.variant === "plain");

  return (
    <>
      {/* 1 · Hero */}
      <PlaidSection
        shade="soft"
        aria-labelledby="hero-baslik"
        className="border-b border-maroon-950/60"
      >
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div>
            <p className="eyebrow">Öğrenci editoryal dergi &amp; topluluk</p>
            <PixelHeading as="h1" id="hero-baslik" size="xl" accent="of Tweed" className="mt-5">
              What is TWEED?
            </PixelHeading>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream-dim sm:text-xl">
              {siteConfig.description}
            </p>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-cream-dim/85">
              Yazılar, tasarımlar ve fikirler; hepsi öğrencilerin elinden çıkma, hepsi aynı tartanın
              iplikleri.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/dergi" className="btn btn-pink">
                Dergiyi keşfet
              </Link>
              <Link href="/tasarimlar" className="btn btn-outline">
                Tasarımlara bak
              </Link>
            </div>
          </div>

          {/* Moodboard kolajı */}
          <div className="relative mx-auto w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[410px]">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rotate-2 border border-pink-300/25 bg-maroon-950/40 sm:-inset-5"
            />
            <figure className="paper relative rotate-[1.5deg] rounded-[3px] p-3 shadow-tile sm:p-3.5">
              <Tape
                tone="pink"
                className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 -rotate-2"
              />
              <div className="relative overflow-hidden border border-maroon-950/25">
                <Image
                  src="/media/moodboard.jpg"
                  alt="TWEED moodboard kolajı: bordo tartan zemin üzerinde “What is TWEED?” piksel yazısı, “Meet the Weavers of Tweed” başlığı, ataşlı polaroid fotoğraf kartları ve alıntılar"
                  width={1170}
                  height={1542}
                  sizes="(min-width: 1024px) 410px, (min-width: 640px) 390px, 84vw"
                  className="h-auto w-full"
                  preload
                />
              </div>
              <figcaption className="mt-2.5 flex items-end justify-between gap-3 px-1">
                <span className="font-script text-[1.5rem] leading-none text-maroon-950">
                  moodboard no. 01
                </span>
                <span className="pb-0.5 text-[0.6rem] font-bold tracking-[0.18em] text-maroon-700 uppercase">
                  TWEED ekibi
                </span>
              </figcaption>
            </figure>
            <Sparkle className="absolute -right-3 -bottom-4 h-5 w-5 text-pink-300/80 sm:-right-5" />
            <Sparkle className="absolute -top-5 -left-3 h-3 w-3 text-gold/80 sm:-left-5" />
          </div>
        </div>
      </PlaidSection>

      {/* 2 · Meet the Weavers */}
      <section
        aria-labelledby="weavers-baslik"
        className="relative isolate overflow-hidden bg-maroon-900"
      >
        <span
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 -z-10"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.84fr_1.16fr] lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow">Kurucular · the Weavers</p>
              <PixelHeading
                as="h2"
                id="weavers-baslik"
                size="lg"
                accent="of Tweed"
                className="mt-4"
              >
                Meet the Weavers
              </PixelHeading>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-dim">
                TWEED’i iki arkadaş kurdu: kelimeleri dokuyan Yağmur ve görsel dilini kuran Mete.
                Derginin her sayısı ikisinin ortak masasından çıkıyor.
              </p>
              <OrnamentRule className="mt-7" />
              <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-cream-dim/80">
                Bizimle birlikte dokumak isteyen herkese kapımız açık — yazar, çizer, tasarımcı ya
                da editör.
              </p>
            </div>

            <ul className="grid gap-14 sm:grid-cols-2 sm:gap-8 lg:gap-10">
              {weavers.map((weaver, index) => (
                <li
                  key={weaver.id}
                  className={cn(
                    "flex flex-col items-center text-center sm:items-start sm:text-left",
                    index === 1 && "sm:mt-12",
                  )}
                >
                  <div className="relative w-full max-w-[236px] sm:mx-0">
                    <PhotoCard
                      src={weaver.photoSrc || undefined}
                      alt={weaver.photoAlt}
                      caption={weaver.handle}
                      subcaption={weaver.name}
                      tilt={weaver.tilt}
                      clip={index % 2 === 0 ? "right" : "left"}
                    />
                  </div>
                  <div className="mt-6 max-w-[300px] sm:max-w-none">
                    <p className="eyebrow text-[0.68rem]">{weaver.role}</p>
                    <p className="mt-2 text-[1.02rem] leading-relaxed text-cream-dim">
                      {weaver.bio}
                    </p>
                    <a
                      href={weaver.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3.5 inline-flex items-center gap-1.5 text-[0.78rem] font-bold tracking-[0.14em] text-pink-200 uppercase underline decoration-pink-300/40 underline-offset-[6px] transition-colors hover:text-pink-100 hover:decoration-pink-200"
                    >
                      Instagram’da takip et: {weaver.handle}
                      <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (yeni sekmede açılır)</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3 · Güncel sayı */}
      <PlaidSection
        shade="strong"
        aria-labelledby="guncel-sayi-baslik"
        className="border-y border-maroon-950/60"
      >
        {currentIssue ? (
          <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Link
              href="/dergi"
              aria-label={`${currentIssue.numberLabel}: ${currentIssue.title} — dergi sayfasına git`}
              className="group relative mx-auto block w-full max-w-[260px] sm:max-w-[300px]"
            >
              <Tape className="absolute -top-3 left-8 z-10 -rotate-6" />
              <div className="rotate-[-2deg] shadow-tile transition-transform duration-300 ease-out group-hover:rotate-0 motion-reduce:transition-none">
                <CoverArt variant={currentIssue.coverVariant} decorative />
              </div>
            </Link>

            <div>
              <p className="eyebrow">Güncel sayı · {currentIssue.season}</p>
              <PixelHeading
                as="h2"
                id="guncel-sayi-baslik"
                size="xl"
                accent={currentIssue.title}
                className="mt-4"
              >
                {currentIssue.numberLabel}
              </PixelHeading>

              <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-pink-300/80 uppercase">
                  Yayın tarihi
                </span>
                <DateStamp date={currentIssue.date} size="md" />
              </p>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream-dim sm:text-xl">
                {currentIssue.teaser}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link href="/dergi" className="btn btn-pink">
                  Sayıya göz at
                </Link>
                <Link href="/dergi#arsiv" className={TEXT_LINK_CLASS}>
                  {archiveIssues.length > 0
                    ? `Arşivde ${archiveIssues.length} sayı`
                    : "Arşive göz at"}
                  <span aria-hidden="true"> →</span>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Link
              href="/dergi"
              aria-label="Dergi sayfasına git — ilk sayı hazırlanıyor"
              className="group relative mx-auto block w-full max-w-[260px] sm:max-w-[300px]"
            >
              <Tape className="absolute -top-3 left-8 z-10 -rotate-6" />
              <div className="rotate-[-2deg] shadow-tile transition-transform duration-300 ease-out group-hover:rotate-0 motion-reduce:transition-none">
                <CoverArt variant="what-is-tweed" decorative />
              </div>
            </Link>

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
                TWEED’in ilk sayısı hazırlanıyor. Sayı adı, kapağı ve PDF’i yayına hazır olduğunda
                burada yerini alacak.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link href="/dergi" className="btn btn-pink">
                  Dergi sayfasını aç
                </Link>
                <Link href="/basvuru" className={TEXT_LINK_CLASS}>
                  Ekibe katıl
                  <span aria-hidden="true"> →</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </PlaidSection>

      {/* 4 · Latest designs */}
      <section
        aria-labelledby="son-tasarimlar-baslik"
        className="relative isolate overflow-hidden bg-maroon-900"
      >
        <span
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 -z-10"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Topluluk vitrini</p>
              <PixelHeading
                as="h2"
                id="son-tasarimlar-baslik"
                size="lg"
                accent="from the community"
                className="mt-4"
              >
                Latest Designs
              </PixelHeading>
            </div>
            <Link href="/tasarimlar" className={cn(TEXT_LINK_CLASS, "pb-1")}>
              Tüm tasarımlar
              <span aria-hidden="true"> →</span>
            </Link>
          </div>

          {latestDesigns.length > 0 ? (
            <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-6">
              {latestDesigns.map((design, index) => (
                <li
                  key={design.id}
                  className={cn(index % 2 === 1 && "mt-6 sm:mt-8 lg:mt-0")}
                >
                  <Link
                    href="/tasarimlar"
                    className="group block"
                    aria-label={`${design.title} — ${design.author}. Tasarımlar sayfasına git.`}
                  >
                    <div className="relative">
                      <Tape
                        tone={index % 2 === 0 ? "pink" : "cream"}
                        className="absolute -top-3 left-1/2 z-10 w-16 -translate-x-1/2 -rotate-2 sm:w-20"
                      />
                      <div
                        className={cn(
                          "paper relative rounded-[3px] p-2 shadow-card transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-0 motion-reduce:transition-none",
                          index % 2 === 0 ? "-rotate-[1.1deg]" : "rotate-[1.1deg]",
                        )}
                      >
                        <div className="overflow-hidden border border-maroon-950/25">
                          <DesignArt variant={design.art} decorative />
                        </div>
                      </div>
                    </div>
                    <h3 className="mt-4 font-serif text-[1.3rem] leading-tight font-bold text-cream">
                      {design.title}
                    </h3>
                    <p className="mt-1 text-[0.66rem] font-semibold tracking-[0.18em] text-pink-300 uppercase">
                      {design.author}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 max-w-xl border border-dashed border-pink-300/35 px-5 py-6 text-[1.05rem] leading-relaxed text-cream-dim">
              İlk topluluk tasarımları çok yakında burada sergilenecek.
            </p>
          )}
        </div>
      </section>

      {/* 5 · Alıntılar */}
      {quotes.length > 0 ? (
        <section
          aria-labelledby="alintilar-baslik"
          className="relative isolate overflow-hidden bg-maroon-950"
        >
          <div aria-hidden="true" className="plaid h-2.5 w-full border-y border-maroon-950/70" />
          <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <p className="eyebrow">Moodboard’dan</p>
              <PixelHeading
                as="h2"
                id="alintilar-baslik"
                size="lg"
                accent="ilham notları"
                className="mt-4"
              >
                From the moodboard
              </PixelHeading>
            </div>

            <div className="mt-12 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
              {plainQuotes.length > 0 ? (
                <div className="space-y-10 sm:space-y-12">
                  {plainQuotes.map((quote, index) => (
                    <div key={quote.id}>
                      {index > 0 ? <OrnamentRule className="mb-10" /> : null}
                      <QuoteFrame
                        quote={quote.text}
                        attribution={quote.attribution}
                        context={quote.context}
                        variant="plain"
                        align="left"
                      />
                    </div>
                  ))}
                </div>
              ) : null}

              {framedQuote ? (
                <div className="mx-auto w-full max-w-sm rotate-[1.5deg] transition-transform duration-300 ease-out hover:rotate-0 motion-reduce:transition-none lg:justify-self-end">
                  <QuoteFrame
                    quote={framedQuote.text}
                    attribution={framedQuote.attribution}
                    context={framedQuote.context}
                    variant="framed"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* 6 · Pano CTA */}
      <PlaidSection
        shade="soft"
        aria-labelledby="pano-baslik"
        className="border-y border-maroon-950/60"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          <div>
            <p className="eyebrow">Topluluk panosu</p>
            <PixelHeading
              as="h2"
              id="pano-baslik"
              size="lg"
              accent="kısa bir not yeter"
              className="mt-4"
            >
              Pano’ya bir not bırak
            </PixelHeading>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-dim">
              Pano, TWEED topluluğunun duvarı: kısa notlar, öneriler, selamlar ve merak edilenler.
              Sen de bir cümle bırak, başkalarının bıraktıklarına göz at.
            </p>
            <div className="mt-8">
              <Link href="/pano" className="btn btn-pink">
                Panoya git
              </Link>
            </div>
          </div>

          {/* Dekoratif pano notları (içerik değil, yalnızca görsel kolaj) */}
          <div
            aria-hidden="true"
            className="relative mx-auto h-52 w-full max-w-[320px] select-none sm:h-56"
          >
            <div className="paper absolute top-4 left-2 w-[54%] -rotate-[5deg] rounded-[2px] p-4 shadow-card">
              <Tape className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-3" tone="pink" />
              <p className="font-script text-[2rem] leading-none text-maroon-950">
                {PANO_NOTE_WORDS[0]}
              </p>
            </div>
            <div className="paper absolute top-0 right-0 w-[48%] rotate-[4deg] rounded-[2px] p-4 shadow-card">
              <Tape className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-2" />
              <p className="font-script text-[1.75rem] leading-none text-maroon-950">
                {PANO_NOTE_WORDS[1]}
              </p>
            </div>
            <div className="paper absolute right-4 bottom-0 w-[58%] rotate-[-2deg] rounded-[2px] p-4 pb-5 shadow-card">
              <Tape
                className="absolute -top-3 right-8 rotate-6"
                tone="pink"
              />
              <p className="font-script text-[1.8rem] leading-none text-maroon-950">
                {PANO_NOTE_WORDS[2]}
              </p>
              <Sparkle className="absolute right-3 bottom-3 h-3 w-3 text-maroon-500" />
            </div>
          </div>
        </div>
      </PlaidSection>

      {/* 7 · Kapanış CTA */}
      <section
        aria-labelledby="katil-baslik"
        className="relative isolate overflow-hidden bg-maroon-900"
      >
        <span
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 -z-10"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <OrnamentRule className="mx-auto flex w-full justify-center" />
            <p className="eyebrow mt-6">Aramıza katıl</p>
            <PixelHeading
              as="h2"
              id="katil-baslik"
              size="xl"
              align="center"
              accent="birlikte dokuyalım"
              className="mt-5"
            >
              Join the Weavers
            </PixelHeading>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream-dim sm:text-xl">
              Yazar, çizer, tasarımcı ya da editör — TWEED’in bir sonraki sayısında senin de
              ipliğin olsun.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-[1rem] leading-relaxed text-cream-dim/80">
              {formOpen
                ? "Başvuru formu yayında; birkaç dakikada doldur, biz de sana dönelim."
                : "Başvuru formu çok yakında. O zamana kadar bize Instagram’dan ya da e-postayla ulaşabilirsin."}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link href="/basvuru" className="btn btn-pink">
                Başvur
              </Link>
              <Link href="/iletisim" className="btn btn-outline">
                Bize Ulaş
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
