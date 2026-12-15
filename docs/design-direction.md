# Tasarım Yönü — TWEED

Bu belge, TWEED sitesinin görsel yönünü ve `minimal-white` tasarım sözleşmesiyle
ilişkisini kayda geçirir.

## Karar: Moodboard görsel yönü önceliklidir

TWEED bir öğrenci editoryal dergisi ve topluluk sitesidir. Görsel dil, ekibin
Instagram moodboard'undan gelir (`public/media/moodboard.jpg`). Bu yön,
`.agents/web-framework/design-system.md` içindeki **minimal-white** sözleşmesinin
renk, tipografi ve dekorasyon kurallarıyla çelişir.

**Görsel yön açısından moodboard kazanır:** koyu bordo/maroon zemin, tartan plaid
doku, pembe piksel başlıklar, pembe el yazısı vurgular, klasik serif alıntılar,
ataşlı polaroid fotoğraf kartları, yaldızlı çerçeve ve yırtık kâğıt kolaj hissi.

**Bunlar minimal-white kurallarına göre kalır** (moodboard'la çelişmezler,
`AGENTS.md` ve `ui-feature` tarafından zorunludur):

- Klavye erişilebilirliği: görünür `:focus-visible` halkası, "İçeriğe geç"
  bağlantısı, etiketli `nav` bölgeleri, `aria-current="page"`, mobil menü
  kapalıyken odak sırasında görünmez öğe bırakmama, Escape ile kapanma.
- Metin/kontrast: gövde metni ve küçük etiketler koyu zeminlerde yeterli
  kontrastla (krem `#F4EBDD`, pembe `#F7C4D4` / `#FBDCE6`).
- Hareket: `prefers-reduced-motion` tercihinde tüm geçiş/animasyonlar kısaltılır.
- Yükleme durumları: ilerideki sayfalar iskelet/boş durum kurallarını izler;
  `pdfUrl: ""` → "PDF çok yakında", `googleFormUrl: ""` → "form çok yakında".
- Türkçe metin: gerçek Türkçe karakterler (ç ğ ı İ ö ş ü) kullanılır, arayüz
  etiketleri Türkçedir.
- Dekoratif öğeler (plaid, parıltı, bant, SVG kapaklar) ekran okuyucularda
  anlam taşımıyorsa `aria-hidden`'dır; anlamlı SVG kapaklar `role="img"` ve
  Türkçe başlık taşır.

## Renk token'ları (`src/app/globals.css` → `@theme`)

| Token | Değer | Kullanım |
| --- | --- | --- |
| `--color-maroon-950` | `#1a0306` | Sayfa zemini, odak halkası dış çizgisi |
| `--color-maroon-900` | `#2a0508` | Bölüm zemini, kapak arka planı |
| `--color-maroon-850` | `#34070c` | Ara ton |
| `--color-maroon-800` | `#400a11` | Kart / yüzey |
| `--color-maroon-700` | `#55101b` | Buton gölgesi, vurgu |
| `--color-maroon-600` | `#671323` | Vurgu, kapak detayları |
| `--color-maroon-500` | `#7a1626` | Burgundy vurgu |
| `--color-maroon-400` | `#9a3243` | Açık burgundy |
| `--color-maroon-300` | `#c06877` | En açık burgundy |
| `--color-pink-100` | `#fdeef3` | Çerçeve içi metin |
| `--color-pink-200` | `#fbdce6` | El yazısı vurgular, hover |
| `--color-pink-300` | `#f7c4d4` | Ana pembe (piksel başlık, buton) |
| `--color-pink-400` | `#ec9cb6` | Pembe gölge / glitch |
| `--color-pink-500` | `#dc7a9b` | Pembe vurgu |
| `--color-cream` | `#f4ebdd` | Gövde metni, kâğıt |
| `--color-cream-dim` | `#dccfbc` | İkincil metin |
| `--color-gold` | `#d2a85c` | Yaldızlı çerçeve |
| `--color-gold-deep` | `#8f6a2e` | Çerçeve gölgesi |
| `--color-panel` | `#566374` | Çerçeveli alıntı paneli (slate) |
| `--color-sage` | `#7f9c86` | Plaid ince yeşil çizgi |

Yardımcı sınıflar: `.plaid` (katmanlı `repeating-linear-gradient` tartan: bordo
zemin, koyu bantlar, geniş kırmızı bantlar, ince krem/yeşil/pembe çizgiler ve
çapraz dokuma tonu), `.paper` (krem kâğıt + grain), `.grain`, `.tape` /
`.tape-pink`, `.gilded-frame`, `.eyebrow`, `.btn` / `.btn-pink` / `.btn-outline`,
`.skip-link`, `.text-glow-pink`.

## Tipografi

`next/font/google` ile yüklenir, `<html>` üzerindeki CSS değişkenleriyle
`@theme` token'larına bağlanır:

| Token | Font | Kaynak | Yedek yığın |
| --- | --- | --- | --- |
| `--font-pixel` | Press Start 2P (400) | `--font-press-start` | `"Courier New", ui-monospace, monospace` |
| `--font-script` | Pinyon Script (400) | `--font-pinyon` | `"Segoe Script", "Brush Script MT", cursive` |
| `--font-serif` / `--font-sans` | Cormorant Garamond (variable, normal + italic) | `--font-cormorant` | `Georgia, "Times New Roman", serif` |

Tüm fontlar `latin` + `latin-ext` alt kümeleriyle istenir. Türkçe karakter
kapsamı (ı İ ş Ş ğ Ğ ü Ü ö Ö ç Ç) Google Fonts deposundaki TTF dosyalarının
`cmap` tabloları `fontTools` ile kontrol edilerek doğrulandı: üç fontta da
eksik karakter yok. Yine de yukarıdaki sistem yedekleri, font yüklenemezse
veya bir glif eksik olursa metnin okunur kalmasını sağlar.

## Bileşenler (`src/components/`)

- `PlaidSection` — plaid zeminli, isteğe bağlı koyu katmanlı bölüm kabuğu.
- `PixelHeading` — piksel başlık + isteğe bağlı el yazısı vurgu satırı.
- `PhotoCard` — ataşlı, hafif eğimli polaroid kart; fotoğraf yoksa prosedürel
  portre yer tutucusu çizer.
- `QuoteFrame` — `"plain"` açık serif alıntı ve `"framed"` yaldızlı çerçeve.
- `CoverArt` — dergi sayıları için 4 prosedürel SVG kapak varyantı
  (`what-is-tweed`, `weavers`, `frame`, `tartan`).
- `DesignArt` — topluluk tasarımları için 8 prosedürel SVG varyantı.
- `Tape`, `Sparkle`, `OrnamentRule` — küçük dekoratif parçalar.
- `SiteHeader` / `SiteNav` / `SiteFooter` — kabuk; `SiteNav` istemci bileşeni
  `usePathname` kullandığı için `Suspense` içindedir (`cacheComponents` uyumu).

## Notlar

- SVG kapaklarda `<defs>` kimliği kullanılmaz; böylece aynı varyant sayfada
  birden çok kez kullanıldığında kimlik çakışması olmaz.
- `src/content/site.ts` içindeki `googleFormUrl: ""` başvuru formunun henüz
  yayında olmadığını, `issues.ts` / `designs.ts` içindeki boş `pdfUrl`
  değerleri PDF'lerin henüz eklenmediğini temsil eder.
- Gövde tipografisi bilinçli olarak serif (Cormorant Garamond); `--font-sans`
  da aynı yığını gösterir. Yardımcı arayüz etiketleri serif büyük harf +
  harf aralığıyla, yalnızca başlık ve küçük vurgular piksel fontla yazılır.
