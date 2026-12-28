import Link from "next/link";
import { ContactCards } from "@/components/contact-cards";
import { OrnamentRule } from "@/components/decorations";
import { PixelHeading } from "@/components/pixel-heading";
import { PlaidSection } from "@/components/plaid-section";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Bize Ulaş",
  description:
    "TWEED ekibiyle iletişime geç: Instagram hesapları, e-posta ve iş birlikleri / tasarım gönderimleri hakkında bilgiler.",
  path: "/iletisim",
});

const INLINE_LINK_CLASS =
  "font-semibold text-pink-200 underline decoration-pink-300/45 underline-offset-4 transition-colors hover:text-pink-100 hover:decoration-pink-200";

export default function IletisimPage() {
  const emailSocial = siteConfig.socials.find((social) => social.kind === "email");
  const emailHref = emailSocial?.url ?? `mailto:${siteConfig.email}`;
  const emailLabel = emailSocial?.handle ?? siteConfig.email;

  return (
    <>
      {/* Giriş */}
      <PlaidSection
        shade="soft"
        aria-labelledby="iletisim-baslik"
        className="border-b border-maroon-950/60"
      >
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">Merhaba de</p>
            <PixelHeading
              as="h1"
              id="iletisim-baslik"
              size="xl"
              accent="get in touch"
              className="mt-5"
            >
              Bize Ulaş
            </PixelHeading>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream-dim sm:text-xl">
              Bir soru, bir fikir, iş birliği önerisi ya da sadece merhaba demek için — TWEED
              ekibine en hızlı Instagram’dan ya da e-postayla ulaşabilirsin.
            </p>
          </div>
          <div>
            <p className="text-[1.02rem] leading-relaxed text-cream-dim/85">
              Başvurular için{" "}
              <Link href="/basvuru" className={INLINE_LINK_CLASS}>
                Başvur
              </Link>{" "}
              sayfasına, tasarım gönderimleri için{" "}
              <Link href="/tasarimlar#tasarim-gonder" className={INLINE_LINK_CLASS}>
                Tasarımlar
              </Link>{" "}
              sayfasına göz atabilirsin; geri kalan her şey için aşağıdaki kanallar açık.
            </p>
          </div>
        </div>
      </PlaidSection>

      {/* İletişim kartları */}
      <section
        aria-labelledby="kanallar-baslik"
        className="relative isolate overflow-hidden bg-maroon-900"
      >
        <span
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 -z-10"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">Kanallar</p>
            <PixelHeading
              as="h2"
              id="kanallar-baslik"
              size="lg"
              accent="nereden ulaşabilirsin?"
              className="mt-4"
            >
              Bize yaz
            </PixelHeading>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-cream-dim">
              Kartlardan birine dokunarak doğrudan mesaj başlatabilirsin; hepsi TWEED ekibinin
              kendi hesapları.
            </p>
          </div>

          {siteConfig.socials.length > 0 ? (
            <div className="mt-12 sm:mt-16">
              <ContactCards socials={siteConfig.socials} />
            </div>
          ) : (
            <p className="mt-10 max-w-xl border border-dashed border-pink-300/35 px-5 py-6 text-[1.05rem] leading-relaxed text-cream-dim">
              İletişim bilgileri çok yakında burada yer alacak.
            </p>
          )}
        </div>
      </section>

      {/* İş birlikleri & gönderiler */}
      <section
        aria-labelledby="is-birlikleri-baslik"
        className="relative isolate overflow-hidden border-t border-pink-300/10 bg-maroon-950"
      >
        <div className="relative mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <OrnamentRule className="mx-auto flex w-full justify-center" />
            <p className="eyebrow mt-6">İş birlikleri &amp; gönderiler</p>
            <h2
              id="is-birlikleri-baslik"
              className="mt-4 font-serif text-[1.9rem] leading-tight font-bold text-cream sm:text-[2.2rem]"
            >
              İş birliği, röportaj ya da tasarım gönderisi
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[1.05rem] leading-relaxed text-cream-dim">
              Okul kulüpleri, bağımsız yayınlar ve öğrenci projeleriyle iş birliğine açığız.
              Tasarımını vitrinde görmek istersen{" "}
              <Link href="/tasarimlar#tasarim-gonder" className={INLINE_LINK_CLASS}>
                Tasarımlar sayfasındaki gönderim bölümüne
              </Link>{" "}
              göz atabilir, dergiye katkı vermek için{" "}
              <Link href="/basvuru" className={INLINE_LINK_CLASS}>
                Başvur
              </Link>{" "}
              sayfasını kullanabilirsin.
            </p>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-cream-dim/80">
              Aklında başka bir şey varsa doğrudan yaz:{" "}
              <a href={emailHref} className={INLINE_LINK_CLASS}>
                {emailLabel}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
