# TWEED

TWEED, Yağmur Kepenek ve Mete Topraklı’nın kurduğu öğrenci editoryal dergisi ve
topluluk sitesidir. Bu depo, sitenin temelini (tasarım token’ları, tipografi,
içerik veri modülleri, kabuk ve yeniden kullanılabilir bileşenler) içerir.

- Next.js 16 (App Router, `src/` dizini) + React 19 + TypeScript
- Tailwind CSS v4 (`@theme` token’ları, `@tailwindcss/turbopack`)
- İçerik: `src/content/` altındaki tipli TypeScript modülleri (tek doğruluk kaynağı)
- Tasarım yönü ve ödünleşimler: [`docs/design-direction.md`](docs/design-direction.md)

## Komutlar

```bash
pnpm install
pnpm dev        # geliştirme sunucusu
pnpm build      # üretim derlemesi
pnpm typecheck  # tsc --noEmit
pnpm lint       # ESLint
```

## Bekleyen içerikler

| Konu | Dosya | Durum |
| --- | --- | --- |
| Alan adı (`metadataBase`, OG URL’leri) | `src/lib/metadata.ts` | Canlı: `https://tweedmagazine.org` (`NEXT_PUBLIC_SITE_URL` Vercel production’da ayarlı) |
| İletişim | `src/content/site.ts`, `src/content/weavers.ts` | `tweedmagazinee@gmail.com`, `@tweedmagazine`, kurucular `@ygamue` ve `@metetopraklii` |
| Başvuru formu | `src/content/site.ts` → `googleFormUrl` | Yayında, `/basvuru` sayfasında gömülü |
| Tasarım gönderim formu | `src/content/site.ts` → `designFormUrl` | `""` — ayrı form henüz başlanmadı |
| Kurucu biyografileri / fotoğrafları | `src/content/weavers.ts` | Fotoğraflar eklendi (Mete’ninki moodboard’dan kırpıldı, düşük çözünürlüklü); Mete’nin asıl fotoğrafları ve gerçek biyografiler bekleniyor |
| Dergi sayıları ve PDF’ler | `src/content/issues.ts` | Henüz sayı yok; ilk sayı bilgileri bekleniyor |
| Topluluk tasarımları | `src/content/designs.ts` | Henüz başvuru yok; ilk işler bekleniyor |
| Moodboard görseli | `public/media/moodboard.jpg` | Yağmur yeni moodboard gönderecek |
| İlk sayının kapağı | `src/components/cover-art.tsx` | Mete hazırlayacak; şimdilik çizim kapak |

Moodboard görseli: `public/media/moodboard.jpg`.
Çekirdek site için zorunlu ortam değişkeni yoktur; opsiyonel `NEXT_PUBLIC_SITE_URL`
kanonik/OG adresini belirler (Vercel production’da `https://tweedmagazine.org`).
Pano için `DATABASE_URL` gerekir, bkz. `.env.example` ve aşağıdaki bölüm.

## Sayfalar

- `/` — ana sayfa: “What is TWEED?” hero, Weavers, güncel sayı, son tasarımlar, alıntılar, Pano çağrısı
- `/dergi` — güncel sayı ve arşiv
- `/tasarimlar` — topluluk tasarımları akışı ve gönderim paneli
- `/basvuru` — ekip başvurusu (Google Form açıldığında gömülü, kapalıyken DM/e-posta yönlendirmesi)
- `/pano` — topluluk panosu (“Bir not bırak”)
- `/iletisim` — bize ulaş

Tüm sayfalar statik olarak prerender edilir (SSG).

## Pano (topluluk panosu)

`/pano`, kısa notların pinlendiği herkese açık panodur. Notlar TWEED’in kendi
Supabase projesindeki `public.tweed_notes` tablosunda tutulur; tablo, CHECK
kısıtları ve dakikalık hız tetikleyicisi `supabase/tweed_notes.sql` dosyasındadır
(Supabase SQL editöründe bir kez çalıştırılır). Projede Supabase “Data API”
(PostgREST) kapalıdır; uygulama doğrudan Postgres’e transaction pooler (6543)
üzerinden `pg` ile bağlanır.

- **Ortam:** `.env.local` içinde `DATABASE_URL` (transaction pooler bağlantısı;
  yalnızca sunucuda kullanılır, istemciye asla sızmamalıdır; bkz. `.env.example`).
  Tanımlı değilse Pano “geçici olarak kullanılamıyor” durumunu gösterir; sitenin
  geri kalanı etkilenmez.
- **Mimari:** `/pano` (`src/app/pano/page.tsx`) veriyi `src/lib/notes.ts`
  içindeki `getBoardNotes()` fonksiyonundan alır (`"use cache"` +
  `cacheTag("tweed-notes")` + `cacheLife("max")`); sayfa derleme sırasında statik
  olarak üretilir, veritabanına erişilemezse uyarı durumuyla önceden oluşturulur.
  İnteraktif form `src/components/note-board.tsx` istemci adasıdır. Yazma
  `POST /api/notes` (`src/app/api/notes/route.ts`) üzerinden yapılır; başarılı
  insert sonrası `revalidateTag("tweed-notes", { expire: 0 })` ve
  `revalidatePath("/pano")` çağrılır. `GET /api/notes?limit=` (varsayılan 60, en
  fazla 100) güncel listeyi `Cache-Control: no-store` ile döndürür.
- **API sözleşmesi:** `POST /api/notes` yalnızca `Content-Type: application/json`
  kabul eder; gövde 2 KB’ı geçemez, not 2–240 karakter olmalı, isim isteğe bağlı
  (en fazla 40 karakter, boşsa “İsimsiz”) ve notta bağlantı (`http://`,
  `https://`, `www.`) bulunamaz. Hatalar Türkçe mesajlı JSON döner:
  `400 invalid_json`, `413 payload_too_large`, `415 unsupported_media_type`,
  `422 validation_failed` (`errors` alanı), `429 rate_limited` (`Retry-After`
  saniye), `503 unavailable`. `website` adlı gizli honeypot alanı doldurulursa
  yazma yapılmaz, sahte `201` dönülür.
- **Sınırlar:** IP başına 10 dakikada en fazla 4 not (bellekte kayan pencere;
  sunucu örneği başına en iyi çaba) + veritabanı tetikleyicisiyle küresel olarak
  60 saniyede en fazla 12 not. Pano en yeni 60 notu gösterir.
- **Moderasyon:** Silme/düzenleme arayüzü yoktur. Uygunsuz bir notu Supabase
  panelindeki Table Editor’da `tweed_notes` tablosundan ilgili satırı silerek
  kaldırın. Silme işlemi uygulama dışında gerçekleştiği için önbellek kendiliğinden
  tazelenmez: değişikliğin sitede görünmesi için panoya yeni bir not eklenmesi
  (on-demand revalidation tetikler) ya da yeniden dağıtım yapılması gerekir.
