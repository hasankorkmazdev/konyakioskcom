
```
```

# Vectanom Kiosk – konyakiosk.com

Konya merkezli **Vectanom Kiosk** (Express Bilgisayar) için hazırlanmış tanıtım ve talep toplama sitesi.
Amaç: kafe, büfe, restoran, belediye ve kütüphane gibi işletmelerin dokunmatik kiosk modellerini
inceleyip WhatsApp, telefon veya iletişim formuyla teklif istemesini sağlamak. Aynı zamanda Google'da
"Konya kiosk", "kafe kiosk" gibi aramalarda görünmek (SEO).

Site **statiktir**: her sayfa derleme sırasında hazır HTML'e çevrilir, sunucu tarafında çalışan bir
uygulama yoktur. Tek istisna iletişim formudur (bkz. [İletişim formu](#iletişim-formu)).

## Kullanılan teknolojiler


| Ne                             | Neden                                           |
| -------------------------------- | ------------------------------------------------- |
| [Astro 5](https://astro.build) | Statik site üretir, hızlıdır                |
| TypeScript                     | Veri dosyalarını tiplerle denetler            |
| sharp                          | Fotoğrafları web için küçültür           |
| Cloudflare Workers             | Yayın (statik dosyalar) ve iletişim formu     |
| Cloudflare Email Routing       | Form taleplerini e-posta olarak iletir          |
| Google Maps JavaScript API     | Elkart dolum noktaları haritası                 |

## Kurulum ve komutlar

```bash
npm install        # ilk kurulum
npm run dev        # geliştirme sunucusu (http://localhost:4321)
npm run build      # yayın için dist/ klasörünü üretir
npm run preview    # derlenmiş siteyi yerelde dener
npm run gorsel     # gorsel-kaynak/ içindeki fotoğrafları işler (aşağıya bakın)
```

## Dosya yapısı

```
konyakiosk/
├── src/
│   ├── pages/            Sayfalar (dosya adı = adres)
│   ├── layouts/          Base.astro: tüm sayfaların ortak iskeleti
│   ├── components/       import'lar yalnızca aşağı akar: pages → sections → kiosk → ui
│   │   ├── layout/       Base'in parçaları: Header, Footer, Breadcrumbs, SeoHead, Analytics, WhatsAppButton
│   │   ├── ui/           Veri bilmeyen yapı taşları (data/ import etmez): Button, Section, PageHead, Card, TagList, MoreLink, Photo, Dropdown
│   │   ├── kiosk/        Site verisini bilen parçalar: ProductCard, ProductCover, KioskArt, Gallery, LogoStrip, ContentSections
│   │   ├── sections/     Sayfaya olduğu gibi konan bölümler: Cta, Faq, RefStrip, UseCases
│   │   └── forms/        ContactForm, DealerForm (+ ortak form.css)
│   ├── data/             Sitenin tüm içeriği (aşağıya bakın)
│   ├── lib/              seo.ts (Google için sayfa bilgisi), text.ts (firstSentence, formatDate), tr.ts (Türkçe ekler)
│   ├── scripts/form.ts   Formların ortak gönderimi (doğrulama, çift gönderim engeli, WhatsApp yedeği)
│   ├── types/index.ts    Veri tipleri (Product, UseCase, Post, ...)
│   └── styles/global.css Token'lar (renk, köşe, gölge), temel stiller ve yerleşim yardımcıları;
│                         component'e ait stil o component'in kendi <style> bloğundadır
├── public/               Olduğu gibi yayınlanan dosyalar (_redirects: eski adres yönlendirmeleri)
│   ├── images/           İşlenmiş fotoğraflar (otomatik üretilir)
│   ├── favicon.svg
│   ├── robots.txt
│   └── _headers          Güvenlik ve önbellek başlıkları
├── worker/               Cloudflare Worker: index.js (/api/* yönlendirme), iletisim.js (form)
├── wrangler.jsonc        Cloudflare Workers yapılandırması (Worker adı, dist/, /api/*)
├── gorsel-kaynak/        Orijinal (büyük) fotoğraflar, yayınlanmaz
├── scripts/gorselleri-isle.mjs Fotoğraf işleme betiği
└── astro.config.mjs      Site adresi, sitemap ve adres biçimi ayarları
```

> Kök dizindeki `index.html` eski bir karşılama sayfasıdır, Astro tarafından kullanılmaz.

## Sayfalar


| Adres                                      | Dosya                                 | İçerik kaynağı                         |
| -------------------------------------------- | --------------------------------------- | -------------------------------------------- |
| `/`                                        | `pages/index.astro`                   | Ürünler, kullanım alanları, bölgeler özeti    |
| `/urunler/`                                | `pages/urunler/index.astro`           | `products.ts`                              |
| `/urunler/<slug>/`                         | `pages/urunler/[slug].astro`          | `products.ts` (her ürün için bir sayfa) |
| `/kullanim-alanlari/`, `/kullanim-alanlari/<slug>/` | `pages/kullanim-alanlari/`                    | `useCases.ts`                               |
| `/hizmet-bolgeleri/<slug>/`                | `pages/hizmet-bolgeleri/[slug].astro` | `locations.ts` (Konya ilçeleri)           |
| `/blog/`, `/blog/<slug>/`                  | `pages/blog/`                         | `posts.ts`                                 |
| `/referanslar/`                            | `pages/referanslar.astro`             | `references.ts` + fotoğraflar             |
| `/kendi-kioskunu-olustur/`                 | `pages/kendi-kioskunu-olustur.astro`  | `configurator.ts`                          |
| `/konya-kiosk/`, `/uygun-maliyetli-kiosk/` | ilgili`.astro` dosyaları             | SEO odaklı açılış sayfaları          |
| `/sss/`, `/hakkimizda/`, `/iletisim/`      | ilgili`.astro` dosyaları             | Genel sayfalar                             |

`[slug]` içeren sayfalar şablondur: ilgili veri dosyasına bir kayıt eklemek yeni bir sayfa oluşturur.

## İçerik nerede, nasıl değişir

Bütün metinler `src/data/` altındadır. Kod okumadan, sadece bu dosyaları düzenleyerek içerik güncellenir.


| Dosya                    | Ne var                                                                | Ne zaman düzenlenir            |
| -------------------------- | ----------------------------------------------------------------------- | --------------------------------- |
| `generalInformation.ts`  | Firma adı, telefon, WhatsApp numarası, site adresi, renk,`waLink()` | İletişim bilgisi değişince  |
| `products.ts`            | Kiosk modelleri: ad, başlık, açıklama, etiketler (`tags`), özellikler, SSS | Ürün eklerken/değiştirirken |
| `useCases.ts`             | Kullanım alanı sayfaları (self servis sipariş, sıramatik vb.) ve önerilen ürünler | Yeni kullanım alanı eklerken           |
| `locations.ts`           | Konya ilçeleri ve ilçe metinleri                                    | Yeni ilçe eklerken             |
| `references.ts`          | Referans kurumlar                                                     | Yeni referans eklerken          |
| `posts.ts`               | Blog yazıları                                                       | Yeni yazı yazarken             |
| `configurator.ts`        | "Kendi Kioskunu Oluştur" seçenekleri ve kuralları                  | Seçenek değişince            |
| `galeri.ts`              | Fotoğraf grupları ve başlıkları                                  | Yeni fotoğraf grubu açınca   |
| `gallery.generated.json` | Fotoğraf listesi,**otomatik üretilir, elle düzenlenmez**           | Hiçbir zaman                   |

Tipler `src/types/index.ts` içindedir. Bir alanı yanlış yazarsanız veya eksik bırakırsanız derleme hata verir.

Not: metinde çift tırnak (`"`) kullanacaksanız önüne `\` koyun, yoksa derleme hata verir.

### Örnek: yeni ürün eklemek

1. `src/data/products.ts` içindeki listeye mevcut bir ürünü kopyalayıp `slug`, `name`, `title`, `description`, `tags` vb. alanları değiştirin.
2. Fotoğrafları ekleyin (sonraki bölüm).
3. `npm run build` ile kontrol edin. `/urunler/<yeni-slug>/` sayfası kendiliğinden oluşur.

## Fotoğraflar

Orijinal fotoğraflar `gorsel-kaynak/` klasörüne konur. `npm run gorsel` komutu bunları kırpar, küçültür
ve `public/images/` altına üç boyutta yazar (liste, büyük, paylaşım). Aynı komut `gallery.generated.json`
listesini de günceller. Dosya adı kuralları, yeni grup ve kurum logosu ekleme adımları için
[gorsel-kaynak/README.md](gorsel-kaynak/README.md) dosyasına bakın.

Önemli: `public/images/` ve `gallery.generated.json` komutla üretilir ama repoya dahildir. Yeni fotoğraf ekledikten sonra
komutu çalıştırıp üretilen dosyaları da commit'leyin.

## SEO nasıl çalışır

Her sayfa `Base.astro` içinden geçer ve şunları otomatik alır:

- `<title>`, açıklama, canonical adres ve sosyal medya kartı (`SeoHead.astro`)
- Google için yapılandırılmış veri (`lib/seo.ts`): işletme bilgisi her sayfada, "Ana Sayfa › Ürünler" yolu
  ve soru-cevap (SSS) sayfa isterse eklenir
- `sitemap-index.xml` (Astro sitemap eklentisi derlemede üretir)

Bir sayfa `Base` bileşenini çağırırken `title`, `description`, `path` verir; `crumbs` ve `faq` isteğe bağlıdır.

## İletişim formu

`/iletisim/` ve `/bayilik/` sayfalarındaki formlar `POST /api/iletisim` adresine gönderilir. Bu isteği
`worker/index.js` karşılar ve `worker/iletisim.js` dosyasına iletir (diğer tüm adresler statik siteden sunulur).
Talep, **Cloudflare Email Routing** ile e-posta olarak gönderilir (`wrangler.jsonc` içindeki `MAIL` bağlantısı).
Gönderen `form@konyakiosk.com`, alıcı varsayılan olarak `hasankorkmazdev@gmail.com` adresidir; e-postada
"Yanıtla" denince formu dolduran kişiye yazılır. Boş bırakılan gizli `website` alanı spam botlarını ayıklar.

Cloudflare panelinde gerekenler:

1. konyakiosk.com > Email > Email Routing açık olmalı.
2. Alıcı adres, Email Routing > Destination addresses altında eklenip doğrulanmış olmalı.
3. Alıcıyı değiştirmek için Workers & Pages > konyakioskcom > Settings > Variables and Secrets içine
   `MAIL_TO` değişkeni eklenir (yeni adres de doğrulanmış olmalı).

`npm run dev` formu çalıştırmaz, form için `npx wrangler dev` kullanılır (siteyi derleyip http://localhost:8787 adresinde açar).
Yerelde e-posta gönderilmez; oluşan e-posta `.wrangler/tmp/` altına dosya olarak yazılır.

## Elkart dolum haritası (Google Maps)

`/elkart-dolum-noktalari/` sayfasındaki harita Google Maps JavaScript API ile çizilir. ATM verisi
`src/data/elkartDolum.ts` içindedir; harita yalnızca o sayfada ve bölüm ekrana yaklaşınca yüklenir.
Derleme sırasında iki ortam değişkeni okunur (örnek: `.env.example`):

- `PUBLIC_GOOGLE_MAPS_API_KEY`: Google Cloud'da açılan tarayıcı anahtarı. Sayfanın kaynağında görünür; bu yüzden
  anahtar "Websites" kısıtıyla yalnızca `konyakiosk.com` adreslerine ve yalnızca Maps JavaScript API'ye açılır.
- `PUBLIC_GOOGLE_MAPS_MAP_ID`: Google Cloud > Map Management'ta açılan harita kimliği (işaretler için gerekli).

Yerelde değişkenler `.env` dosyasına yazılır (git'e girmez). Yayında Cloudflare panelinde Workers & Pages >
konyakioskcom > Settings > Build > Variables and secrets altına eklenir. Anahtar tanımlı değilse yayındaki
sayfada harita açılmaz; liste, arama ve "Konumumu kullan" sıralaması çalışmaya devam eder.

## Yayın

Cloudflare Workers üzerinde yayınlanır (Workers Builds, GitHub'a push edilince derler; hangi dalın yayına gittiği
Cloudflare panelindeki proje ayarlarından görülür). Dağıtım `wrangler.jsonc` ile yapılır: `npm run build` çalışır,
`dist/` statik dosya olarak, `worker/index.js` de `/api/*` için yüklenir.
Sayfa ziyaretleri Cloudflare Web Analytics ile ölçülür (`components/layout/Analytics.astro`).

## Kodlama kuralları

- Bileşen ve tip adları PascalCase (`Header.astro`, `Product`), değişken ve veri dosyaları camelCase (`generalInformation.ts`).
- Elle yazılan veri `.ts`, makinenin ürettiği veri `.json`.
- Sayfa adresleri Türkçe ve kebab-case (`kendi-kioskunu-olustur`), sonunda `/` ile biter.
- Yeni bileşen tek bir işi yapmalı: sayfa iskeleti `layout/`, sayfa bölümü `sections/`, küçük parça `ui/`.
