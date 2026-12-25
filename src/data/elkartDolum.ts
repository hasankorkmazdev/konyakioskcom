import type { DolumNoktasi, DolumSayfasi } from '../types';
export type { DolumNoktasi, DolumSayfasi } from '../types';

// /elkart-dolum-noktalari/ sayfası. Hedef: "elkart dolum"; yan ifadeler: el kart dolum, elkart dolum noktaları,
// en yakın elkart dolum noktası, elkart dolum yerleri, konya kart dolum, elkart bakiye yükleme.
// Search Console'da bu ifadeler gösterim alıyor ama tıklama almıyordu (Aralık 2026).
//
// Kaynaklar:
// - Konumlar: Konbeltaş dolum ATM'lerinin servis kayıtları. Belediyenin listesindeki (konyakart.konya.bel.tr/sayfa/dolumnoktalari)
//   68 "KONBELTAŞ (KIOSK)" satırıyla koordinat koordinat karşılaştırıldı, hepsi eşleşti (9 Aralık 2026).
//   Belediye listesindeki adsız "KONBELTAŞ (YENİ)" kaydı (Ferhuniye) adı bilinmediği için alınmadı.
// - Mahalle ve ilçe: koordinattan OpenStreetMap Nominatim ile çıkarıldı. Kültür Park 5 İhsaniye, diğerleri Ferhuniye çıktı.
//   Kültür Park 1, 2 ve 3 aynı yerde; 4 ve 5 bu üçünün yakınında.
// - ATM'deki işlemler ve ödeme: references.ts içindeki Konya Kart projesi (kendi ürettiğimiz kiosklar).
// - e-Dolum, yeşil buton, mobil uygulama, bakiye sorgulama: edolum.konya.bel.tr, konyakart.konya.bel.tr ve atus.konya.bel.tr (9 Aralık 2026).
// Ücret bilgisi bilerek yazılmadı: sık değişiyor, resmi ücret sayfasına bağlantı veriliyor.
//
// ATM taşınırsa koordinatı ve mahallesi burada güncellenir, `checked` tarihi değiştirilir.
export const dolumNoktalari: DolumNoktasi[] = [
  { no: 1, ad: 'Kayalar Camii', mahalle: 'Akademi', ilce: 'Selçuklu', lat: 38.013897, lng: 32.517154 }, // eski adı "Kültür Park 1"; buraya taşındı
  { no: 2, ad: 'Otogar 1', mahalle: 'Yazır', ilce: 'Selçuklu', lat: 37.949371, lng: 32.512502 },
  { no: 3, ad: 'Kunduracılar', mahalle: 'Musalla Bağları', ilce: 'Selçuklu', lat: 37.893505, lng: 32.497740 },
  { no: 4, ad: 'Bosna', mahalle: 'Akademi', ilce: 'Selçuklu', lat: 38.009400, lng: 32.518652 },
  { no: 5, ad: 'Anıt', mahalle: 'Sahibata', ilce: 'Meram', lat: 37.868162, lng: 32.486142 },
  { no: 6, ad: 'Nalçacı', mahalle: 'Ferhuniye', ilce: 'Selçuklu', lat: 37.881531, lng: 32.489372 },
  { no: 7, ad: 'Japon Parkı', mahalle: 'Yazır', ilce: 'Selçuklu', lat: 37.976768, lng: 32.516013 },
  { no: 8, ad: 'Elmalılı Hamdi', mahalle: 'Yazır', ilce: 'Selçuklu', lat: 37.958790, lng: 32.513698 },
  { no: 9, ad: 'Otogar 2', mahalle: 'Yazır', ilce: 'Selçuklu', lat: 37.949371, lng: 32.512502 },
  { no: 10, ad: 'Adliye', mahalle: 'Akabe', ilce: 'Karatay', lat: 37.860979, lng: 32.542968 },
  { no: 11, ad: 'Sanayi', mahalle: 'Bedir', ilce: 'Selçuklu', lat: 37.899853, lng: 32.489835 },
  { no: 12, ad: 'Kent Plaza', mahalle: 'Bedir', ilce: 'Selçuklu', lat: 37.906612, lng: 32.495873 },
  { no: 13, ad: 'Kampüs 1', mahalle: 'Akademi', ilce: 'Selçuklu', lat: 38.019547, lng: 32.513928 },
  { no: 14, ad: 'Kampüs 2', mahalle: 'Akademi', ilce: 'Selçuklu', lat: 38.019547, lng: 32.513928 },
  { no: 15, ad: 'Zafer 1', mahalle: 'İhsaniye', ilce: 'Selçuklu', lat: 37.871765, lng: 32.490036 },
  { no: 16, ad: 'Zafer 2', mahalle: 'İhsaniye', ilce: 'Selçuklu', lat: 37.871765, lng: 32.490036 },
  { no: 17, ad: 'Sancak', mahalle: 'Beyhekim', ilce: 'Selçuklu', lat: 37.982287, lng: 32.516713 },
  { no: 18, ad: 'Eyüp Sultan', mahalle: 'Cumhuriyet', ilce: 'Selçuklu', lat: 37.936575, lng: 32.510769 },
  { no: 19, ad: 'Teknik Lise', mahalle: 'Dumlupınar', ilce: 'Selçuklu', lat: 37.925367, lng: 32.508004 },
  { no: 20, ad: 'Kule Site', mahalle: 'Feritpaşa', ilce: 'Selçuklu', lat: 37.887722, lng: 32.494812 },
  { no: 21, ad: 'Belediye', mahalle: 'Ferhuniye', ilce: 'Selçuklu', lat: 37.876621, lng: 32.488205 },
  { no: 22, ad: 'Fırat Caddesi', mahalle: 'Beyhekim', ilce: 'Selçuklu', lat: 37.995113, lng: 32.518479 },
  { no: 23, ad: 'Alaaddin', mahalle: 'İhsaniye', ilce: 'Selçuklu', lat: 37.872178, lng: 32.493924 },
  { no: 24, ad: 'NEÜ Kampüsü', mahalle: 'Köyceğiz', ilce: 'Meram', lat: 37.865393, lng: 32.420479 },
  { no: 25, ad: 'Kampüs 3', mahalle: 'Akademi', ilce: 'Selçuklu', lat: 38.019547, lng: 32.513928 },
  { no: 26, ad: 'Texas', mahalle: 'Şemsitebrizi', ilce: 'Karatay', lat: 37.873512, lng: 32.494289 },
  { no: 27, ad: 'Şerafettin Camii', mahalle: 'Şemsitebrizi', ilce: 'Karatay', lat: 37.872135, lng: 32.498283 },
  { no: 28, ad: 'Kayalı Park', mahalle: 'Sahibata', ilce: 'Meram', lat: 37.871853, lng: 32.498367 },
  { no: 29, ad: 'Kültür Park 2', mahalle: 'Ferhuniye', ilce: 'Selçuklu', lat: 37.873906, lng: 32.489293 },
  { no: 30, ad: 'Eski Garaj', mahalle: 'Sarıyakup', ilce: 'Karatay', lat: 37.865333, lng: 32.502662 },
  { no: 31, ad: 'Eğitim Fakültesi', mahalle: 'Aşkan', ilce: 'Meram', lat: 37.864294, lng: 32.453318 },
  { no: 32, ad: 'Meram Devlet Hastanesi', mahalle: 'Ayanbey', ilce: 'Meram', lat: 37.861635, lng: 32.444876 },
  { no: 33, ad: 'Çınar Altı', mahalle: 'Köyceğiz', ilce: 'Meram', lat: 37.853213, lng: 32.422645 },
  { no: 34, ad: 'Aykent', mahalle: 'Horozluhan', ilce: 'Selçuklu', lat: 37.928250, lng: 32.530084 },
  { no: 35, ad: 'Yazır', mahalle: 'Yazır', ilce: 'Selçuklu', lat: 37.971540, lng: 32.515369 },
  { no: 36, ad: 'MTA', mahalle: 'Yazır', ilce: 'Selçuklu', lat: 37.965130, lng: 32.514525 },
  { no: 37, ad: 'Birinci Organize', mahalle: 'Cumhuriyet', ilce: 'Selçuklu', lat: 37.928848, lng: 32.509018 },
  { no: 38, ad: 'Şehitler Camii', mahalle: 'Aydınlıkevler', ilce: 'Selçuklu', lat: 37.911240, lng: 32.500032 },
  { no: 39, ad: 'Karatay Kongre Merkezi', mahalle: 'Fetih', ilce: 'Karatay', lat: 37.868978, lng: 32.535501 },
  { no: 40, ad: 'Karşehir', mahalle: 'Fetih', ilce: 'Karatay', lat: 37.868917, lng: 32.542680 },
  { no: 41, ad: 'Kültür Park 3', mahalle: 'Ferhuniye', ilce: 'Selçuklu', lat: 37.873906, lng: 32.489293 }, // Kültür Park 1 ve 2 ile aynı yerde (servis bilgisi)
  { no: 42, ad: 'Kültür Park 4', mahalle: 'Ferhuniye', ilce: 'Selçuklu', lat: 37.873810, lng: 32.488670 },
  { no: 43, ad: 'Kültür Park 5', mahalle: 'İhsaniye', ilce: 'Selçuklu', lat: 37.873800, lng: 32.488040 },
  { no: 44, ad: 'Texas 2', mahalle: 'Şemsitebrizi', ilce: 'Karatay', lat: 37.873541, lng: 32.494231 },
  { no: 45, ad: 'Konya Gar', mahalle: 'Konevi', ilce: 'Meram', lat: 37.866404, lng: 32.476749 },
  { no: 46, ad: 'Yazır Hareket Merkezi', mahalle: 'Yazır', ilce: 'Selçuklu', lat: 37.957270, lng: 32.494110 },
  { no: 47, ad: 'Fetih Caddesi', mahalle: 'Akabe', ilce: 'Karatay', lat: 37.869000, lng: 32.526000 },
  { no: 48, ad: 'Mevlana Kültür Merkezi', mahalle: 'Hacıveyiszade', ilce: 'Karatay', lat: 37.870572, lng: 32.515760 },
  { no: 49, ad: 'Mevlana', mahalle: 'Aziziye', ilce: 'Karatay', lat: 37.870440, lng: 32.506220 },
  { no: 50, ad: 'Kültür Park 1', mahalle: 'Ferhuniye', ilce: 'Selçuklu', lat: 37.873906, lng: 32.489293 }, // eski adı "Kayalar Camii"; 1 numarayla ad değiştirildi
  { no: 51, ad: 'Buzluk Başı', mahalle: 'Akademi', ilce: 'Selçuklu', lat: 38.002830, lng: 32.519670 },
  { no: 52, ad: 'Piri Reis', mahalle: 'Beyhekim', ilce: 'Selçuklu', lat: 37.989560, lng: 32.517890 },
  { no: 53, ad: 'Erenkaya', mahalle: 'Binkonutlar', ilce: 'Selçuklu', lat: 37.943940, lng: 32.511900 },
  { no: 54, ad: 'Bin Konutlar', mahalle: 'Binkonutlar', ilce: 'Selçuklu', lat: 37.940610, lng: 32.511360 },
  { no: 55, ad: 'Medaş', mahalle: 'Yazır', ilce: 'Selçuklu', lat: 37.953920, lng: 32.513130 },
  { no: 56, ad: 'Sakarya', mahalle: 'Sakarya', ilce: 'Selçuklu', lat: 37.916660, lng: 32.506060 },
  { no: 57, ad: '15 Temmuz', mahalle: 'Ferhuniye', ilce: 'Selçuklu', lat: 37.875690, lng: 32.493310 },
  { no: 58, ad: 'Mahmut Sami İHL', mahalle: 'Akıncılar', ilce: 'Selçuklu', lat: 37.894810, lng: 32.480790 },
  { no: 59, ad: 'Selçuklu Gar', mahalle: 'Musalla Bağları', ilce: 'Selçuklu', lat: 37.898410, lng: 32.498060 },
  { no: 60, ad: 'Konevi Konutları', mahalle: 'Yenişehir', ilce: 'Meram', lat: 37.849880, lng: 32.473300 },
  { no: 61, ad: 'Beyhekim Hastanesi', mahalle: 'Beyhekim', ilce: 'Selçuklu', lat: 37.988710, lng: 32.482280 },
  { no: 62, ad: 'Erenköy Hareket Merkezi', mahalle: 'Hanaybaşı', ilce: 'Selçuklu', lat: 37.913630, lng: 32.451670 },
  { no: 63, ad: 'Kızılay Hastanesi', mahalle: 'Sahibata', ilce: 'Meram', lat: 37.866460, lng: 32.498360 },
  { no: 64, ad: 'İl Milli Eğitim', mahalle: 'Çaybaşı', ilce: 'Meram', lat: 37.865380, lng: 32.500800 },
  { no: 65, ad: 'Şehir Hastanesi Hareket Merkezi', mahalle: 'İstiklal', ilce: 'Karatay', lat: 37.854060, lng: 32.553700 },
  { no: 66, ad: 'Alakova Hareket Merkezi', mahalle: 'Alakova', ilce: 'Meram', lat: 37.773040, lng: 32.501760 },
  { no: 67, ad: 'Gödene Toki Hareket Merkezi', mahalle: 'Gödene', ilce: 'Meram', lat: 37.740480, lng: 32.412640 },
  { no: 68, ad: 'Dutlu Kır Hareket Merkezi', mahalle: 'Durunday', ilce: 'Meram', lat: 37.837530, lng: 32.417530 },
];

/** Listede ilçelerin sırası: ATM sayısına göre çoktan aza. */
export const dolumIlceleri: DolumNoktasi['ilce'][] = ['Selçuklu', 'Meram', 'Karatay'];

/** Sayfada görünen ATM adı: "Konbeltaş Otogar 1 ATM'si". Belediyenin listesinde ATM'ler Konbeltaş adıyla geçer. */
export const atmAdi = (n: DolumNoktasi) => `Konbeltaş ${n.ad} ATM'si`;

export const elkartDolumSayfasi: DolumSayfasi = {
  title: "Elkart Dolum Noktaları: En Yakın Elkart ATM'si | Vectanom",
  description: "Konya'daki 68 Elkart (Konya Kart) dolum ATM'sinin mahalle mahalle listesi. Konumunuzu paylaşın, size en yakın dolum noktasını ve yol tarifini gösterelim.",
  h1: "Elkart Dolum Noktaları: Size En Yakın Dolum ATM'si",
  // Giriş ve not kısa tutulur: harita telefonda da ilk ekranda görünmeli. Ayrıntılar locator.details içinde, haritanın altında.
  intro: "Konya'daki 68 Elkart (Konya Kart) dolum ATM'si haritada. Konumunuzu paylaşın, size en yakın ATM'yi görün.",
  notice: "Konya Büyükşehir Belediyesi'nin ya da Konbeltaş'ın resmi sayfası değildir; ATM'leri üreten ve servisini veren ekip hazırladı.",
  published: '2026-12-09',
  checked: '2026-12-09',
  photoId: 'konya-buyuksehir-belediyesi-tahsilat-kiosku-1',
  locator: {
    heading: "Elkart dolum ATM'leri haritası (68 nokta)",
    details: "Konya'da Elkart'a bakiye yükleyebileceğiniz 68 Konbeltaş dolum ATM'si var; çoğu otobüs ve tramvay duraklarında. Hepsi haritada ve durak adı, mahalle ve ilçesiyle listede yer alıyor. Sayfa açılınca tarayıcınız konum izni ister; izin verirseniz yeriniz ve en yakın ATM haritada gösterilir, liste size en yakın ATM'den başlayarak sıralanır. Haritadaki \"En yakın kiosku bul\" düğmesiyle konumunuzu yenileyebilirsiniz.",
    text: "Haritadaki bir noktaya ya da listedeki bir ATM'ye dokunun; yol tarifi için Google Haritalar'da ya da Yandex Haritalar'da açın. Konumunuz yalnızca tarayıcınızda kullanılır, bize gönderilmez. Mesafeler kuş uçuşudur.",
    source: "ATM konumları servis kayıtlarımızdan alındı ve Konya Büyükşehir Belediyesi'nin dolum noktaları listesiyle tek tek karşılaştırıldı. Otogar, Kampüs, Zafer ve Kültürpark gibi noktalarda aynı yerde birden fazla ATM var; haritada bu noktalardaki ATM sayısı yazıyor. Mahalle bilgisi OpenStreetMap verisinden alındı.",
  },
  sections: [
    {
      heading: "Dolum ATM'sinde neler yapılır?",
      list: [
        { label: 'Bakiye yükleme', text: "Kartınızı ATM'nin kart haznesine bırakın, yüklemek istediğiniz tutarı seçin ve ödemeyi yapın." },
        { label: 'Abonman yükleme', text: 'Vizeli kartlarda abonman seçeneği açılır; ayrıca kimlik göstermeniz gerekmez.' },
        { label: 'Bakiye sorgulama', text: 'Kartınızda kalan bakiye ekranda görünür.' },
        { label: 'Yeni kart', text: "Kartı olmayan yolcu ATM'den tam kart satın alabilir." },
      ],
      after: ["Dolum ATM'leri dış mekân kabinlerinde 7/24 çalışır; gece de aydınlatmalıdır."],
    },
    {
      heading: "Dolum ATM'sinde nasıl ödeme yapılır?",
      list: [
        { label: 'Kâğıt para', text: 'ATM Türk lirası banknot kabul eder.' },
        { label: 'Kredi kartı', text: 'Temassız, çipli ya da manyetik şeritli kartla ödeyebilirsiniz.' },
        { label: 'Para üstü', text: "ATM'ler şu an para üstü vermiyor. Abonman ya da yeni kart alırken tam tutarı yatırın veya kartla ödeyin." },
      ],
    },
    {
      heading: "Elkart'a başka nasıl bakiye yüklenir?",
      list: [
        { label: 'Yetkili bayiler', text: "Market ve büfe gibi 360'tan fazla yetkili bayide bakiye ve abonman yüklenir. Bayilerin adresleri belediyenin dolum noktaları listesinde yer alıyor." },
        { label: 'İnternetten e-Dolum', text: "Belediyenin e-Dolum sayfasından banka kartıyla bakiye ya da abonman alınır. Kartınızın kişiselleştirilmiş (fotoğraflı, T.C. kimlik numaranıza kayıtlı) olması ya da kart numaranızı bilmeniz gerekir." },
        { label: 'Yeşil buton', text: "e-Dolum'la aldığınız tutar, otobüs, tramvay ya da turnikedeki kart okuyucunun yeşil butonuna basıp kartınızı okuttuğunuzda kartınıza geçer." },
        { label: 'Mobil uygulama', text: "Belediyeye göre e-Dolum yalnızca kendi web sayfasından yapılıyor; Google Play ya da App Store'da resmi bir dolum uygulaması yok." },
      ],
    },
    {
      heading: 'Elkart bakiyesi nasıl sorgulanır?',
      paragraphs: [
        "Kartınızı herhangi bir dolum ATM'sine okuttuğunuzda bakiyeniz ekranda görünür. İnternetten sorgulamak için Konya Büyükşehir Belediyesi'nin ATUS sitesindeki bakiye sorgulama sayfasına T.C. kimlik numaranızı ya da kart numaranızı girin. Kart numarası dolum fişinde yazar.",
      ],
    },
    {
      heading: "Bu dolum ATM'lerini kim üretti?",
      paragraphs: [
        "Konya'daki 68 Elkart dolum ATM'sini Vectanom olarak biz ürettik ve kurduk. Bakım ve servisini Express Bilgisayar'ın yazılım şirketi Gora Yazılım yürütüyor. ATM'ler günde yaklaşık 60.000 işlem yapıyor.",
        'Belediyeniz ya da ulaşım şirketiniz için kart dolum kiosku arıyorsanız, kioskun özelliklerine ve Konya Kart projesinin ayrıntılarına bakabilirsiniz.',
      ],
      list: [
        { text: 'Ulaşım kartı dolum kiosku: işlemler, ödeme birimleri ve teknik özellikler', href: '/kullanim-alanlari/ulasim-karti-dolum-kiosku/' },
        { text: 'Konya Kart projesi: kurulum takvimi ve sahadan fotoğraflar', href: '/referanslar/konya-buyuksehir-belediyesi/' },
      ],
    },
  ],
  officialLinks: [
    { label: 'Belediyenin dolum noktaları listesi (bayiler dahil)', href: 'https://konyakart.konya.bel.tr/sayfa/elkart-dolum-noktalari' },
    { label: 'İnternetten yükleme: e-Dolum', href: 'https://edolum.konya.bel.tr/' },
    { label: 'Bakiye sorgulama (ATUS)', href: 'https://atus.konya.bel.tr/atus/bakiye-sorgula' },
    { label: 'Güncel ulaşım ücretleri ve bakiye yükleme işlemleri', href: 'https://konyakart.konya.bel.tr/sayfa/konyakart-bakiye-yukleme-islemleri' },
  ],
  faq: [
    { q: 'En yakın Elkart dolum noktası nerede?', a: "Bu sayfada konum izni verin ya da haritadaki \"En yakın kiosku bul\" düğmesine basın; liste size en yakın dolum ATM'sinden başlayarak sıralanır ve haritada gösterilir. Konum izni vermek istemezseniz durak, mahalle ya da ilçe adıyla arayabilirsiniz." },
    { q: 'Elkart ile Konya Kart aynı kart mı?', a: "Evet. Konya'nın toplu ulaşım kartı önce Elkart adını taşıyordu, bugün Konya Kart (resmi yazımıyla Konyakart) adıyla kullanılıyor. elkart.konya.bel.tr adresi de artık Konyakart sitesine yönleniyor." },
    { q: "Elkart dolum ATM'leri 7/24 açık mı?", a: "Evet. Dolum ATM'leri dış mekân kabinlerinde 7/24 çalışır." },
    { q: "Dolum ATM'sinde kredi kartıyla yükleme yapılır mı?", a: "Evet. ATM'ler kâğıt paranın yanında temassız, çipli ve manyetik şeritli kredi kartlarıyla da ödeme alır." },
    { q: "Dolum ATM'si para üstü verir mi?", a: "Hayır, ATM'ler şu an para üstü vermiyor. Abonman ya da yeni kart alırken tam tutarı yatırın veya kartla ödeyin." },
    { q: "Elkart'a internetten para yüklenir mi?", a: "Evet. edolum.konya.bel.tr adresinden banka kartıyla bakiye ya da abonman alabilirsiniz. Tutar, araçtaki ya da turnikedeki kart okuyucunun yeşil butonuna basıp kartınızı okuttuğunuzda kartınıza geçer." },
    { q: 'Elkart dolumu için mobil uygulama var mı?', a: "Belediyenin açıklamasına göre e-Dolum yalnızca kendi web sayfasından yapılıyor; Google Play ya da App Store'da resmi bir dolum uygulaması yok." },
    { q: 'Yeni Elkart nereden alınır?', a: "Kartı olmayan yolcu dolum ATM'lerinden tam kart satın alabilir." },
    { q: 'Bu sayfa belediyenin mi?', a: "Hayır. Bu sayfayı, Konya'daki dolum ATM'lerini üreten ve servisini veren firma olarak hazırladık. Resmi bilgi için konyakart.konya.bel.tr adresine bakın." },
  ],
  cta: {
    title: 'Kurumunuz için kart dolum kiosku mu arıyorsunuz?',
    text: "Konya'daki 68 Elkart dolum ATM'sini biz ürettik. Kart sisteminizi ve kurulum noktalarınızı anlatın, size özel teklif hazırlayalım.",
  },
};
