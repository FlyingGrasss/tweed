import Link from "next/link";
import { isApplicationFormOpen, isDesignFormOpen, siteConfig } from "@/content/site";
import { SocialLinkList } from "./contact-cards";
import { OrnamentRule, Sparkle } from "./decorations";
import { PixelHeading } from "./pixel-heading";
import { PlaidSection } from "./plaid-section";

const LINK_ACCENT_CLASS =
  "font-semibold text-pink-200 underline decoration-pink-300/45 underline-offset-4 transition-colors hover:text-pink-100 hover:decoration-pink-200";

const QUIET_LINK_CLASS =
  "inline-flex items-center gap-1.5 text-[0.78rem] font-bold tracking-[0.16em] text-pink-200 uppercase underline decoration-pink-300/40 underline-offset-[6px] transition-colors hover:text-pink-100 hover:decoration-pink-200";

function SendChecklist() {
  return (
    <ul className="space-y-2.5 text-[1.02rem] leading-relaxed text-cream-dim">
      <li className="flex gap-3">
        <Sparkle className="mt-2 h-2.5 w-2.5 shrink-0 text-pink-300/80" />
        <span>
          <strong className="font-semibold text-pink-100">Görsel:</strong> işin kendisi — yüksek
          çözünürlüklü dosya ya da net bir fotoğraf.
        </span>
      </li>
      <li className="flex gap-3">
        <Sparkle className="mt-2 h-2.5 w-2.5 shrink-0 text-pink-300/80" />
        <span>
          <strong className="font-semibold text-pink-100">Kısa açıklama:</strong> işini bir-iki
          cümleyle anlatan bir not.
        </span>
      </li>
      <li className="flex gap-3">
        <Sparkle className="mt-2 h-2.5 w-2.5 shrink-0 text-pink-300/80" />
        <span>
          <strong className="font-semibold text-pink-100">İsim:</strong> vitrinde görünmesini
          istediğin ad (istersen Instagram hesabın).
        </span>
      </li>
    </ul>
  );
}

/**
 * /basvuru sayfasının başvuru bölümü.
 * `isApplicationFormOpen()` true ise gömülü Google Form + yeni sekme bağlantısı,
 * false ise DM / e-posta yönlendirmeli "çok yakında" paneli gösterir.
 */
export function ApplicationPanel() {
  const formOpen = isApplicationFormOpen();
  const formUrl = siteConfig.googleFormUrl.trim();

  return (
    <section
      id="basvuru-formu"
      aria-labelledby="basvuru-formu-baslik"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-pink-300/10 bg-maroon-950"
    >
      <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {formOpen ? (
          <>
            <div className="max-w-2xl">
              <p className="eyebrow">Başvuru · form yayında</p>
              <PixelHeading
                as="h2"
                id="basvuru-formu-baslik"
                size="lg"
                accent="aramıza katıl"
                className="mt-4"
              >
                Başvuru formu
              </PixelHeading>
              <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-cream-dim">
                Formu doldurmak birkaç dakika sürer. Yüklenmezse ya da ayrı pencerede doldurmak
                istersen{" "}
                <a
                  href={formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_ACCENT_CLASS}
                >
                  yeni sekmede aç
                  <span aria-hidden="true"> ↗</span>
                </a>
                .
              </p>
            </div>

            <div className="mt-10 overflow-hidden border border-pink-300/25 bg-cream shadow-tile">
              <div aria-hidden="true" className="plaid h-2.5 w-full border-b border-maroon-950/50" />
              <iframe
                src={`${formUrl}?embedded=true`}
                title="TWEED başvuru formu (Google Form)"
                loading="lazy"
                className="block min-h-[1050px] w-full border-0 bg-cream sm:min-h-[1150px]"
              />
            </div>
          </>
        ) : (
          <div className="relative overflow-hidden border border-pink-300/25 bg-maroon-900 p-6 pt-9 shadow-tile sm:p-10 sm:pt-12 lg:p-12">
            <div aria-hidden="true" className="plaid absolute inset-x-0 top-0 h-2.5" />
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div>
                <p className="eyebrow">Başvuru · yakında</p>
                <PixelHeading
                  as="h2"
                  id="basvuru-formu-baslik"
                  size="lg"
                  accent="çok yakında"
                  className="mt-4"
                >
                  Başvuru formu
                </PixelHeading>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream-dim">
                  Başvuru formu çok yakında burada olacak. O zamana kadar ekibe katılmak için bize
                  Instagram DM ya da e-posta ile ulaşabilirsin — mesajını görünce dönüş yapıyoruz.
                </p>

                <div className="mt-8">
                  <h3 className="font-serif text-[1.15rem] leading-snug font-bold tracking-[0.03em] text-pink-100">
                    DM’de şunları yaz:
                  </h3>
                  <ul className="mt-3.5 space-y-2.5 text-[1.02rem] leading-relaxed text-cream-dim">
                    <li className="flex gap-3">
                      <Sparkle className="mt-2 h-2.5 w-2.5 shrink-0 text-pink-300/80" />
                      <span>Adın ve okulun / sınıfın.</span>
                    </li>
                    <li className="flex gap-3">
                      <Sparkle className="mt-2 h-2.5 w-2.5 shrink-0 text-pink-300/80" />
                      <span>Katılmak istediğin alan: yazar, çizer, kıyafet tasarımcısı ya da editör.</span>
                    </li>
                    <li className="flex gap-3">
                      <Sparkle className="mt-2 h-2.5 w-2.5 shrink-0 text-pink-300/80" />
                      <span>Varsa kısa bir örnek işin ya da aklındaki fikir.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="self-start border border-pink-300/15 bg-maroon-950/45 p-5 sm:p-6">
                <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-pink-300/85 uppercase">
                  O zamana kadar ulaş
                </p>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-cream-dim">
                  En hızlı yol Instagram DM; e-posta da olur.
                </p>

                {siteConfig.socials.length > 0 ? (
                  <SocialLinkList socials={siteConfig.socials} className="mt-5" />
                ) : (
                  <p className="mt-5 text-[0.98rem] text-cream-dim">
                    İletişim bilgileri kısa süre içinde burada yer alacak.
                  </p>
                )}

                <Link href="/iletisim" className={`${QUIET_LINK_CLASS} mt-5`}>
                  İletişim sayfası
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * /tasarimlar sayfasındaki "Tasarımını gönder" bölümü.
 * Form açıksa Google Form bağlantısı, kapalıysa Instagram DM yönlendirmesi gösterir.
 */
export function DesignSubmissionPanel() {
  const formOpen = isDesignFormOpen();
  const formUrl = siteConfig.designFormUrl.trim();
  const instagramSocials = siteConfig.socials.filter((social) => social.kind === "instagram");
  const interimSocials = instagramSocials.length > 0 ? instagramSocials : siteConfig.socials;

  return (
    <PlaidSection
      id="tasarim-gonder"
      shade="strong"
      aria-labelledby="tasarim-gonder-baslik"
      className="scroll-mt-20 border-t border-maroon-950/60"
    >
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <p className="eyebrow">Açık çağrı</p>
          <PixelHeading
            as="h2"
            id="tasarim-gonder-baslik"
            size="lg"
            accent="vitrine ekle"
            className="mt-4"
          >
            Tasarımını gönder
          </PixelHeading>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream-dim">
            Bir kapak, illüstrasyon, kolaj, tipografi denemesi ya da aklına gelen başka bir görsel
            iş — TWEED vitrini topluluktan gelen her işe açık.
          </p>
          <OrnamentRule className="mt-7" />
          <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-cream-dim/80">
            Seçilen işler vitrine eklenir; editörler gerekirse kısa bir düzenleme yapabilir.
          </p>
        </div>

        <div className="relative overflow-hidden border border-pink-300/25 bg-maroon-950/60 p-6 pt-8 shadow-tile sm:p-8 sm:pt-9">
          <div aria-hidden="true" className="plaid absolute inset-x-0 top-0 h-2.5" />

          {formOpen ? (
            <>
              <p className="eyebrow">Form yayında</p>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-cream-dim">
                Aşağıdaki formu doldur; görselini ve kısa açıklamanı eklemeyi unutma. Form yeni
                sekmede açılır.
              </p>
              <a
                href={formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-pink mt-6"
              >
                Tasarımını gönder
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (yeni sekmede açılır)</span>
              </a>
            </>
          ) : (
            <>
              <p className="eyebrow">Form yakında</p>
              <h3 className="mt-4 font-serif text-[1.85rem] leading-tight font-bold text-cream">
                Gönderim formu{" "}
                <span className="font-script text-[1.45em] leading-[0.8] font-normal text-pink-200">
                  çok yakında
                </span>
              </h3>
              <p className="mt-4 text-[1.04rem] leading-relaxed text-cream-dim">
                Form yayına girene kadar tasarımını Instagram DM ile gönderebilirsin; aşağıdaki
                hesaplardan birine yazman yeterli.
              </p>

              {interimSocials.length > 0 ? (
                <SocialLinkList socials={interimSocials} className="mt-6" />
              ) : (
                <Link href="/iletisim" className={`${QUIET_LINK_CLASS} mt-5`}>
                  İletişim sayfası
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </>
          )}

          <div className="mt-8 border-t border-pink-300/15 pt-6">
            <h3 className="font-serif text-[1.1rem] leading-snug font-bold tracking-[0.03em] text-pink-100">
              Neler göndermelisin?
            </h3>
            <div className="mt-3.5">
              <SendChecklist />
            </div>
          </div>
        </div>
      </div>
    </PlaidSection>
  );
}
