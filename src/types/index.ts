export interface Photo {
  id: string;
  group: string; // örn. "urunler/klavyeli-kiosk"
  w: number;
  h: number;
  thumb: string;
  large: string;
  download: string;
  alt: string;
}

export interface Group {
  key: string; // "urunler/klavyeli-kiosk"
  slug: string;
  title: string;
  blurb: string;
  photos: Photo[];
}

export interface Location {
  slug: string;
  name: string;
  text: string;
}

export interface Post {
  slug: string; // /blog/<slug>/ adresinde yayınlanır
  title: string; // <title>: en fazla 60 karakter, marka sonda
  description: string; // 120–155 karakter
  h1: string;
  intro: string; // başlığın altındaki giriş
  summary?: string; // girişin hemen altında kısa cevap
  published: string; // YYYY-AA-GG
  modified: string; // içerik esaslı değişince güncellenir
  photos?: string[]; // galeri.ts grup anahtarları; ilk fotoğraf kapak ve paylaşım görseli olur
  photoAlt?: string;
  sections: ContentSection[]; // ContentSections ile yazılır
  product?: string; // products.ts slug'ı: başlık altındaki ikinci düğme
  related?: { label: string; href: string }[]; // "Bunlara da bakın" bağlantıları
  faq?: { q: string; a: string; link?: { href: string; label: string } }[];
}

export type KioskType = string;

export interface Product {
  slug: string;
  type: KioskType;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  tags: string[];
  features: string[];
  uses: string[];
  faq: { q: string; a: string; link?: { href: string; label: string } }[];
}

export interface Reference {
  slug: string; // gorsel-kaynak/referanslar/<slug>/ klasörü ve logolar/<slug>.(svg|png) dosya adı
  name: string;
  group: string;
  note: string;
  logoBg?: 'dark'; // logo beyaz öğeler içeriyorsa koyu zemin kullan
  useCases?: string[]; // useCases.ts slug'ları: referans sayfasında "İlgili Kullanım Alanları" olarak listelenir
  // Ayrıntılı proje sayfası (isteğe bağlı): verilmezse sayfa name ve note alanlarından üretilir
  title?: string;
  description?: string;
  h1?: string;
  intro?: string;
  facts?: { value: string; label: string }[]; // başlığın altındaki rakam şeridi, örn. { value: '58', label: 'kiosk' }
  sections?: ContentSection[];
  faq?: { q: string; a: string }[];
  embed?: ReferenceEmbed; // kurumun kendi paylaşımı (Instagram reel); proje bölümlerinin ardından iframe ile gösterilir
}

/**
 * Kurumun sosyal medya paylaşımı. Video kurumun hesabında kalır, biz yalnızca iframe ile gösterip kaynağa bağlantı veririz.
 * iframe'in içi Instagram'ındır (kendi betiği ve çerezleri); sayfamıza JavaScript eklenmez, loading="lazy" ile geç yüklenir.
 */
export interface ReferenceEmbed {
  src: string; // https://www.instagram.com/reel/<kod>/embed/
  href: string; // özgün paylaşım adresi
  title: string; // bölüm başlığı (H2) ve iframe title
  caption: string; // iframe'in altındaki açıklama
}

export interface UseCase {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  benefits?: string[]; // "Sağladığı Faydalar" listesi; sections kullanan sayfada faydalar bir bölüm olarak yazılır
  sections?: ContentSection[]; // girişten sonra gelen ayrıntılı bölümler
  recommended: string[];
  faq: { q: string; a: string; link?: { href: string; label: string } }[];
}

export interface ContentListItem {
  text: string;
  label?: string; // verilirse maddenin başında kalın yazılır: "Etiket: metin"
  href?: string; // verilirse madde bir iç bağlantı olur
}

/** Başlıklı metin bölümü (H2): paragraflar, liste veya iki sütunlu tablo, ardından isteğe bağlı kapanış paragrafları. */
export interface ContentSection {
  heading: string;
  paragraphs?: string[];
  list?: (string | ContentListItem)[];
  ordered?: boolean; // liste adım adım numaralı mı
  table?: { head: string[]; rows: string[][] }; // ilk sütun satır başlığıdır; 2 ya da daha çok sütun
  after?: string[];
}

export interface Nedir {
  slug: string; // /<slug>/ adresinde yayınlanır, örn. "self-servis-kiosk-nedir"
  title: string;
  description: string;
  h1: string;
  intro: string;
  summary: string; // girişin hemen altında kısa cevap
  published: string; // YYYY-AA-GG
  modified: string; // içerik güncellendikçe değiştirin
  photoAlt: string;
  sections: ContentSection[]; // ContentSections ile yazılır
  product: string; // products.ts slug'ı: sayfada referans verilen bizim ürünümüz
  useCases: string[]; // useCases.ts slug'ları
  related: string[]; // başka nedir sayfalarının slug'ları
  faq: { q: string; a: string; link?: { href: string; label: string } }[];
}

/** Elkart (Konya Kart) dolum ATM'si: /elkart-dolum-noktalari/ sayfasında listelenir. */
export interface DolumNoktasi {
  no: number; // servis kayıtlarındaki ATM numarası; sayfada gösterilmez
  ad: string; // durak ya da yer adı; sayfada "Konbeltaş <ad> ATM'si" olarak yazılır
  mahalle: string; // "Mahallesi" eki olmadan
  ilce: 'Selçuklu' | 'Meram' | 'Karatay';
  lat: number;
  lng: number;
}

/** Elkart dolum noktaları sayfasının metni. Harita ve liste sayfa şablonunda, verisi DolumNoktasi[]. */
export interface DolumSayfasi {
  title: string;
  description: string;
  h1: string;
  intro: string;
  notice: string; // "resmi sayfa değildir" notu
  published: string; // YYYY-AA-GG
  checked: string; // konum listesinin son kontrol tarihi (YYYY-AA-GG); sitemap lastmod da buradan gelir
  photoId: string; // referanslar/konya-buyuksehir-belediyesi grubundan sayfa başı fotoğrafı
  locator: { heading: string; details: string; text: string; source: string }; // harita ve liste bölümü; details ve text haritanın altında
  sections: ContentSection[]; // listeden sonra gelen bilgi bölümleri
  officialLinks: { label: string; href: string }[]; // resmi sayfalara dış bağlantılar
  faq: { q: string; a: string; link?: { href: string; label: string } }[];
  cta: { title: string; text: string };
}
