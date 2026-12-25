import manifest from './gallery.generated.json';
import type { Photo, Group } from '../types';
export type { Photo, Group } from '../types';


const titles: Record<string, { title: string; blurb: string }> = {
  'urunler/klavyeli-kiosk': { title: 'Klavyeli Kiosk', blurb: '24 inç dokunmatik ekranlı, klavyeli kiosk. Sorgulama ve kayıt işlemleri için.' },
  'urunler/yatay-kiosk': { title: 'Yatay Masa Tipi (Desk) Kiosk', blurb: 'Yatay ekranlı, masa biçimli ayaklı desk kiosk. Danışma, bilgilendirme ve sipariş için.' },
  'urunler/dikey-kiosk': { title: 'Dikey Kiosk', blurb: '32 inç dikey ekranlı kiosk.' },
  'urunler/kutuphane-kiosk': { title: 'Kütüphane Kiosk', blurb: '32 inç kütüphane kioskları.' },
  'urunler/self-servis-kiosk': { title: 'Self Servis Sipariş Kiosku', blurb: 'Kafe, restoran ve büfe için self-servis sipariş kioskları.' },
  'urunler/standart-kiosk': { title: 'Standart Kiosk', blurb: 'Farklı renk seçenekleriyle ayaklı standart kiosklar.' },
  'urunler/ekonomik-kiosk': { title: 'Ekonomik Kiosk', blurb: 'Bütçe dostu, ayaklı kiosk modeli.' },
  'urunler/odeme-kiosku': { title: 'Ödeme Kioskları', blurb: 'Mifare, kredi kartı okuyuculu ve yazıcılı 24 inç ödeme kioskları.' },
  'urunler/tahsilat-kabini': { title: 'Tahsilat Kabinleri', blurb: 'Dış mekan tahsilat ve su ödeme noktası kabin tasarımları.' },
  'urunler/doviz-altin-atm': { title: "Döviz ve Altın ATM'si", blurb: 'İki yönlü döviz bozdurma ve blisterli gram altın satışı yapan ATM.' },
  'referanslar/konya-buyuksehir-belediyesi': { title: 'Konya Büyükşehir Belediyesi', blurb: 'Konya Kart (Elkart) dolum ve satış kioskları.' },
  'referanslar/koski': { title: 'KOSKİ', blurb: 'Kiosk tahsilat sistemi.' },
  'referanslar/kaski': { title: 'KASKİ', blurb: 'Kiosk tahsilat sistemi.' },
  'referanslar/sivas-belediyesi': { title: 'Sivas Belediyesi', blurb: 'Kiosk tahsilat sistemi.' },
  'referanslar/igdir-belediyesi': { title: 'Iğdır Belediyesi', blurb: 'Kiosk tahsilat sistemi.' },
  'referanslar/bayburt-belediyesi': { title: 'Bayburt Belediyesi', blurb: 'Su faturası, belediye vergileri ve su kartı yükleme için akıllı vezneler.' },
  'referanslar/ordu-oski': { title: 'Ordu OSKİ', blurb: 'Su faturası ödeme, borç sorgulama ve su kartı yükleme kioskları.' },
};

const words: Record<string, string> = {
  on: 'ön görünüm', arka: 'arka görünüm', sag: 'sağ görünüm', sol: 'sol görünüm', yan: 'yan görünüm', ust: 'üst görünüm',
  capraz: 'çapraz görünüm', perspektif: 'perspektif görünüm', teknik: 'teknik çizim', beyaz: 'beyaz', siyah: 'siyah', gri: 'gri',
  kirmizi: 'kırmızı', mavi: 'mavi', ekran: 'ekran', yazicili: 'yazıcılı', barkod: 'barkod', okuyuculu: 'okuyuculu',
};

/** Dosya adından üretilemeyen alt metinler (fotoğraf id'si -> alt). */
const altOverrides: Record<string, string> = {
  'self-servis-kiosk-sesli-siparis-teknik-ozellikler': 'Sesli sipariş kiosku teknik özellikleri ve ölçüleri',
  'konya-buyuksehir-belediyesi-tahsilat-kiosku-1': 'Durakta ortak sundurma altında iki Konya Kart dolum kiosku',
  'konya-buyuksehir-belediyesi-tahsilat-kiosku-2': 'Gece aydınlatmasıyla Elkart dolum ve satış noktası kiosku',
  'konya-buyuksehir-belediyesi-tahsilat-kiosku-3': 'Konya Kart dolum kioskunun ön yüzü: ekran, kart haznesi ve kredi kartı POS birimi',
  'konya-buyuksehir-belediyesi-tahsilat-kiosku-4': 'Konya Kart dolum kiosku, yan görünüm',
  'ordu-oski-kiosku-1': 'Ordu OSKİ Dijital İşlem Merkezi kiosku: su faturası ödeme, borç sorgulama ve su kartı yükleme',
  // 2–4: OSKİ'nin 17 Aralık 2026 tanıtım videosundan kesilen kareler (başkan adı geçen alt şeritsiz; 4'te abone ve sayaç no bulanık)
  'ordu-oski-kiosku-2': 'OSKİ kioskunun yan paneli: su faturası öde, borç sorgula, su kartı yükle',
  'ordu-oski-kiosku-3': 'OSKİ kiosku ekranı: TC kimlik, abone ya da sicil numarasıyla borç sorgulama',
  'ordu-oski-kiosku-4': 'OSKİ kiosku ekranı: su kartına yüklenecek tutarın seçilmesi',
  'bayburt-belediyesi-akilli-vezne-1': 'Bayburt Belediyesi akıllı vezneleri: solda nakit ve kartlı ATM-EDPTS-5000, sağda kartlı ATM-EDPTS-3000',
  'bayburt-belediyesi-akilli-vezne-2': 'ATM-EDPTS-5000 akıllı vezne, saçaklı ve aydınlatmalı kabinin çapraz görünümü',
  'bayburt-belediyesi-akilli-vezne-3': 'Bayburt akıllı vezne ekranı: fatura ve borç ödeme, su kartına kredi yükleme',
  'bayburt-belediyesi-akilli-vezne-4': 'Bayburt akıllı veznesinin yan ve arka yüzü: su faturası, emlak, ilan reklam ve çevre temizlik vergisi, kart yükleme',
};

function altFor(title: string, id: string): string {
  if (altOverrides[id]) return altOverrides[id];
  const tokens = id.split('-');
  const tail: string[] = [];
  for (let i = tokens.length - 1; i >= 0; i--) {
    const t = tokens[i];
    if (words[t]) tail.unshift(words[t]);
    else if (/^\d+$/.test(t)) continue; // numaraları atla
    else break;
  }
  return tail.length ? `${title} – ${tail.join(' ')}` : `${title} – görsel`;
}

const path = (group: string, id: string, kind: 'thumb.webp' | 'large.webp' | 'paylas.jpg') => `/images/${group}/${id}-${kind}`;

export function getGroup(key: string): Group {
  const items = (manifest.groups as Record<string, { id: string; w: number; h: number }[]>)[key] ?? [];
  const meta = titles[key] ?? { title: key, blurb: '' };
  return {
    key,
    slug: key.split('/')[1],
    title: meta.title,
    blurb: meta.blurb,
    photos: items.map((p) => ({
      id: p.id,
      group: key,
      w: p.w,
      h: p.h,
      thumb: path(key, p.id, 'thumb.webp'),
      large: path(key, p.id, 'large.webp'),
      download: path(key, p.id, 'paylas.jpg'),
      alt: altFor(meta.title, p.id),
    })),
  };
}

export const logos = manifest.logos as Record<string, { src: string; w: number; h: number }>;

/** Bir ürün/sektör sayfası için birden çok gruptan görsel toplar. */
export const photosOf = (...keys: string[]) => keys.flatMap((k) => getGroup(k).photos);

export const cover = (key: string): Photo => getGroup(key).photos[0];

/**
 * Ürün sayfası -> gösterilecek galeri grupları.
 * Yalnızca o ürünün kendi fotoğrafları eklenir; başka modelin fotoğrafı (alt metni de o modelin adını taşır)
 * yanıltıcıdır. Fotoğrafı olmayan ürün (desk, totem, sıramatik, haritalama) burada yer almaz, sayfası fotoğrafsız görünür.
 */
export const productPhotoGroups: Record<string, string[]> = {
  'klavyeli-kiosk': ['urunler/klavyeli-kiosk'],
  'yatay-kiosk': ['urunler/yatay-kiosk'],
  'dikey-kiosk': ['urunler/dikey-kiosk', 'urunler/standart-kiosk', 'urunler/ekonomik-kiosk'],
  'kutuphane-kiosk': ['urunler/kutuphane-kiosk'],
  'siparis-kiosk': ['urunler/self-servis-kiosk'],
};

/** Kullanım alanı sayfası -> gösterilecek galeri grupları */
export const useCasePhotoGroups: Record<string, string[]> = {
  'self-servis-siparis-kiosku': ['urunler/self-servis-kiosk'],
  'belediye-siramatik-kiosku': ['urunler/tahsilat-kabini', 'urunler/odeme-kiosku', 'referanslar/koski', 'referanslar/sivas-belediyesi', 'referanslar/igdir-belediyesi', 'referanslar/ordu-oski', 'referanslar/bayburt-belediyesi'],
  'hastane-kiosk': ['urunler/dikey-kiosk', 'urunler/standart-kiosk'],
  'havalimani-check-in-kiosku': ['urunler/dikey-kiosk', 'urunler/standart-kiosk'],
  'kutuphane-kiosku': ['urunler/kutuphane-kiosk'],
  'bilgilendirme-kiosku': ['urunler/yatay-kiosk', 'urunler/standart-kiosk'],
  'otopark-odeme-kiosku': ['urunler/odeme-kiosku', 'urunler/tahsilat-kabini'],
  'fatura-odeme-kiosku': ['urunler/odeme-kiosku', 'referanslar/koski', 'referanslar/ordu-oski'],
  'ulasim-karti-dolum-kiosku': ['referanslar/konya-buyuksehir-belediyesi'],
  'yiyecek-icecek-otomati-kiosku': ['urunler/self-servis-kiosk', 'urunler/odeme-kiosku'],
  // Görseller gorsel-kaynak/urunler/doviz-altin-atm/ klasörüne konup `npm run gorsel` çalıştırılınca kendiliğinden görünür
  'doviz-altin-atm': ['urunler/doviz-altin-atm'],
};

/**
 * Kullanım alanı kapağı (liste kartı, sayfa başı ve paylaşım görseli): kendi gruplarından seçilen fotoğrafın id'si.
 * Verilmezse ilk fotoğraf kullanılır. Listede iki alan aynı görselle görünmesin diye ilk fotoğrafı ortak olanlar burada ayrılır.
 */
const useCaseCoverIds: Record<string, string> = {
  'self-servis-siparis-kiosku': 'self-servis-kiosk-capraz', // ön görünümün içinde gri zemin kutusu var
  'havalimani-check-in-kiosku': 'standart-kiosk-beyaz-yan', // ilk fotoğraf hastane ile ortak
  'bilgilendirme-kiosku': 'yatay-masa-tipi-kiosk-perspektif',
  'otopark-odeme-kiosku': 'mifare-odeme-kiosku-24-inc-siyah-1', // ilk fotoğrafın içinde gri zemin kutusu var
  'fatura-odeme-kiosku': 'koski-tahsilat-kiosku-2', // ilk fotoğraf otopark ile ortak; KOSKİ'deki gerçek kurulum
  'yiyecek-icecek-otomati-kiosku': 'self-servis-kiosk-on-2', // ilk fotoğraf self servis sipariş ile ortak
};

export function useCaseCover(slug: string): Photo | undefined {
  const photos = photosOf(...(useCasePhotoGroups[slug] ?? []));
  return photos.find((p) => p.id === useCaseCoverIds[slug]) ?? photos[0];
}
