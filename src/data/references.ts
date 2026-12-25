import type { Reference } from '../types';
export type { Reference } from '../types';

// Yeni kurum eklemek: gorsel-kaynak/referanslar/<slug>/ klasörüne fotoğrafları,
// gorsel-kaynak/referanslar/logolar/<slug>.svg|png dosyasına logoyu koyup `npm run gorsel` çalıştırın.
// Her kurumun kendi sayfası /referanslar/<slug>/ adresinde otomatik oluşur.
// Ayrıntılı proje sayfası için title, description, h1, intro, facts, sections ve faq alanları eklenir (Konya Büyükşehir örneği).
export const references: Reference[] = [
  {
    // Kart sistemi önce "Elkart" adını taşıyordu, sonra "Konya Kart" oldu; ikisi de aranıyor.
    slug: 'konya-buyuksehir-belediyesi',
    name: 'Konya Büyükşehir Belediyesi',
    group: 'referanslar/konya-buyuksehir-belediyesi',
    note: 'Konya Kart (Elkart) dolum ve satış kioskları, 68 cihaz',
    useCases: ['ulasim-karti-dolum-kiosku', 'belediye-siramatik-kiosku'],
    title: 'Konya Kart (Elkart) Dolum Kiosku Projesi | Vectanom',
    description: 'Konya Büyükşehir Belediyesi için ürettiğimiz 68 Konya Kart (Elkart) dolum ve satış kioskunun kurulum takvimi, özellikleri ve sahadan fotoğrafları.',
    h1: 'Konya Kart (Elkart) Dolum ve Satış Kioskları',
    intro: "Konya Büyükşehir Belediyesi'nin Konya Kart (eski adıyla Elkart) ulaşım kartı sistemi için 68 dolum ve satış kiosku ürettik ve kurduk. Yolcular bu kiosklarda kartlarına kâğıt para ya da kredi kartıyla bakiye ve abonman yüklüyor, bakiyelerini sorguluyor ve yeni kart alıyor. Kiosklar 7/24 çalışıyor ve günde yaklaşık 60.000 işlem yapıyor.",
    facts: [
      { value: '68', label: 'kiosk' },
      { value: '60.000', label: 'günlük işlem' },
      { value: '%97', label: 'başarı oranı' },
      { value: '7/24', label: 'kesintisiz hizmet' },
    ],
    sections: [
      {
        heading: 'Proje kapsamı',
        paragraphs: [
          "Kioskların donanımını, dış mekân kabinlerini ve yazılımını biz ürettik, kurulumlarını biz yaptık. Kiosklar, Konya Kart sistemiyle kapalı bir yerel ağ üzerinden haberleşiyor. Bakım ve servisi, Express Bilgisayar'ın yazılım şirketi Gora Yazılım yürütüyor.",
          "İlk kiosklar Elkart'ın sarı-siyah renkleriyle kuruldu. Sonraki kiosklar mavi Konya Kart tasarımıyla üretildi.",
        ],
      },
      {
        heading: 'Kurulum takvimi',
        table: {
          head: ['Tarih', 'Kurulum'],
          rows: [
            ['12 Nisan 2022', '1 test cihazı: kâğıt para, bozuk para ve kredi kartı birimleriyle tam donanımlı'],
            ['13 Eylül 2023', '30 kiosk, bozuk para birimi olmadan'],
            ['17 Ekim 2024', '28 kiosk, bozuk para birimi olmadan'],
          ],
        },
        after: [
          "Eylül 2023 ve Ekim 2024'te kurulan 58 kiosk bozuk para birimi olmadan üretildi. Bu kiosklarda ödeme kâğıt para ve kredi kartıyla alınıyor.",
          "Sonraki kurulumlarla sahadaki kiosk sayısı 68'e ulaştı.",
        ],
      },
      {
        heading: 'Konya Kart kiosklarının yerleri',
        paragraphs: [
          'Kioskların çoğu toplu taşıma duraklarında. Bosna Hersek, Eski Sanayi, Kültürpark ve Kayalı Park durakları en yoğun kurulum noktaları arasında. Bazı duraklarda iki kiosk, ortak bir sundurmanın altında yan yana duruyor.',
        ],
        list: [{ text: "Elkart dolum noktaları: 68 kioskun durak, mahalle ve ilçe listesi, size en yakın ATM", href: '/elkart-dolum-noktalari/' }],
      },
      {
        heading: 'Yolcular kioskta neler yapabiliyor?',
        list: [
          { label: 'Bakiye yükleme', text: 'Konya Kart kioskun kart haznesine bırakılır, yüklenecek tutar kâğıt para ya da kredi kartıyla ödenir.' },
          { label: 'Abonman yükleme', text: 'Kartı vizeli olan yolcu abonman seçeneğinden abonmanını yükler. Ayrıca kimlik doğrulaması gerekmez.' },
          { label: 'Bakiye sorgulama', text: 'Kartta kalan bakiye ekranda görüntülenir.' },
          { label: 'Yeni kart', text: 'Kartı olmayan yolcu kiosktan tam kart satın alır. Kart haznesi 500 kart alıyor.' },
        ],
      },
      {
        heading: 'Ödeme ve kart okuma',
        list: [
          { label: 'Kâğıt para', text: 'Kiosk tüm Türk lirası banknotlarını kabul edebiliyor. Hangi banknotların kabul edileceği ayarlardan seçiliyor.' },
          { label: 'Kredi kartı', text: 'Temassız, çipli ve manyetik şeritli kartlarla ödeme alınıyor.' },
          { label: 'Para üstü', text: 'Kiosklar para üstü verebilecek donanıma sahip. Belediye bu özelliği şu an kapalı tutuyor.' },
          { label: 'Konya Kart okuma', text: 'Kart motorsuz bir hazneye bırakılıp temassız okunuyor. Kartla yapılan işlemler kioskun içindeki SAM güvenlik modülüyle korunuyor.' },
        ],
      },
      {
        heading: 'Operatör ekranı ve kasa yönetimi',
        paragraphs: [
          'Operatör kioska arkadaki kilitli kapıdan erişir ve kendi ekranından işlem yapar. Operatör giriş yaptığında, o sırada süren bir yolcu işlemi yoksa ön ekran durdurulur.',
        ],
        list: [
          { label: 'Gün sonu', text: 'Gün sonu raporu operatör ekranından alınır.' },
          { label: 'Kasa boşaltma', text: 'Para kasaları boşaltılır ve sayım fişi yazdırılır.' },
          { label: 'Alarm kurma', text: 'Kioskun alarmı operatör ekranından kurulur.' },
        ],
      },
      {
        heading: 'Güvenlik ve uzaktan izleme',
        list: [
          { label: 'Alarm', text: 'Vandalizm, su baskını, yüksek sıcaklık ve hırsızlık girişiminde alarm verir.' },
          { label: 'Kamera', text: 'Kameralar karanlıkta da görüntü alıyor ve gece gündüz 7/24 çalışıyor.' },
          { label: 'Arıza bildirimi', text: 'Arıza ve benzeri durumlar bildirim sistemiyle ilgili ekibe iletiliyor.' },
        ],
      },
      {
        heading: 'Aydınlatma ve reklam',
        list: [
          { label: 'Gece gündüz aydınlatma', text: 'Kabin aydınlatmasının açılıp kapanma saatleri takvimden ayarlanıyor.' },
          { label: 'Reklam', text: 'Kiosklar ana ekranda reklam oynatıyor.' },
        ],
      },
      {
        heading: 'Kurumunuz için kart dolum kiosku',
        paragraphs: [
          'Kullandığınız kart sistemini, kurulum noktalarını ve cihaz sayısını iletin. Konya Kart projesindeki deneyimimizle ödeme birimlerini, kabin tasarımını ve operatör süreçlerini kurumunuza göre birlikte belirleyelim.',
        ],
        list: [{ text: 'Ulaşım kartı dolum kiosku: özellikler ve teknik bilgiler', href: '/kullanim-alanlari/ulasim-karti-dolum-kiosku/' }],
      },
    ],
    faq: [
      { q: 'Konya Kart dolum kiosklarını kim üretti?', a: "Kioskları, dış mekân kabinlerini ve yazılımını Vectanom (Express Bilgisayar) üretti ve kurdu. Bakım ve servisi Express Bilgisayar'ın yazılım şirketi Gora Yazılım yürütüyor." },
      { q: 'Bu projede kaç Konya Kart kiosku kuruldu?', a: "Bugün sahada 68 kiosk çalışıyor. Nisan 2022'deki test cihazının ardından Eylül 2023'te 30, Ekim 2024'te 28 kiosk kuruldu; sonraki kurulumlarla sayı 68'e ulaştı." },
      { q: 'Konya Kart kiosklarında hangi işlemler yapılır?', a: 'Bakiye yükleme, abonman yükleme, bakiye sorgulama ve yeni kart satın alma.' },
      { q: 'Konya Kart kiosklarına bozuk para atılır mı?', a: 'Seri kurulumdaki kiosklarda bozuk para birimi yok. Ödeme kâğıt para ve kredi kartıyla yapılıyor.' },
      { q: 'Konya Kart kioskları para üstü verir mi?', a: 'Kiosklar para üstü verebilecek donanıma sahip; ancak belediye bu özelliği şu an kapalı tutuyor.' },
      { q: 'Konya Kart kiosklarına abonman yüklemek için kimlik gerekir mi?', a: 'Hayır. Kartı vizeli olan yolcu, abonman seçeneğinden kimlik doğrulaması olmadan yükleme yapabiliyor.' },
      { q: 'Konya Kart kiosklarının bulunduğu yerler nereler?', a: "Kioskların çoğu toplu taşıma duraklarında; Bosna Hersek, Eski Sanayi, Kültürpark ve Kayalı Park durakları en yoğun noktalar arasında. 68 kioskun tamamını durak, mahalle ve ilçesiyle Elkart dolum noktaları sayfamızda listeledik." },
    ],
  },
  { slug: 'koski', name: 'KOSKİ', group: 'referanslar/koski', note: 'Nakit ve kredi kartlı su bedeli tahsilat kioskları', useCases: ['fatura-odeme-kiosku'] },
  { slug: 'kaski', name: 'KASKİ', group: 'referanslar/kaski', note: 'Kahramanmaraş tahsilat kiosku', useCases: ['fatura-odeme-kiosku'] },
  { slug: 'sivas-belediyesi', name: 'Sivas Belediyesi', group: 'referanslar/sivas-belediyesi', note: 'Nakit ve kredi kartlı tahsilat kioskları', useCases: ['belediye-siramatik-kiosku', 'fatura-odeme-kiosku'] },
  { slug: 'igdir-belediyesi', name: 'Iğdır Belediyesi', group: 'referanslar/igdir-belediyesi', note: 'Kiosk tahsilat sistemi', logoBg: 'dark', useCases: ['belediye-siramatik-kiosku', 'fatura-odeme-kiosku'] },
  {
    // Belediye cihazları "Akıllı Vezne" adıyla duyurdu; ilk etaptaki 3 cihaz bizim. Sonraki noktalar başka firmanın olabilir, yazılmaz.
    // Logo: adiyaman.bel.tr/assets/img/logo.svg. Fotoğraf yok; gorsel-kaynak/referanslar/adiyaman-belediyesi/ klasörüne konunca görünür.
    slug: 'adiyaman-belediyesi',
    name: 'Adıyaman Belediyesi',
    group: 'referanslar/adiyaman-belediyesi',
    note: 'Yaman Kart yükleme ve fatura ödeme yapan 3 akıllı vezne',
    useCases: ['ulasim-karti-dolum-kiosku', 'fatura-odeme-kiosku', 'belediye-siramatik-kiosku'],
    title: 'Adıyaman Yaman Kart Yükleme ve Akıllı Vezne | Vectanom',
    description: 'Adıyaman Belediyesi için kurduğumuz 3 akıllı vezne: ASKİM fatura ve su kartı ödemesi, Yaman Kart yükleme ve tam kart satışı tek cihazda, 7/24.',
    h1: 'Adıyaman Belediyesi – Yaman Kart Yükleme Noktası',
    intro: "Adıyaman Belediyesi'nin \"Akıllı Vezne\" adıyla hizmete açtığı ilk 3 cihazı Haziran 2026'da biz kurduk. Vatandaşlar bu veznelerde Yaman Kart'a bakiye yüklüyor ve yeni kart alıyor; fatura ve borçlarını sorgulayıp ödüyor, su kartına yükleme yapıyor. Vezneler 7/24 çalışıyor.",
    facts: [
      { value: '3', label: 'akıllı vezne' },
      { value: '2', label: 'kurum tek cihazda' },
      { value: '7/24', label: 'kesintisiz hizmet' },
    ],
    sections: [
      {
        heading: 'Proje kapsamı',
        paragraphs: [
          "Adıyaman Belediyesi, vatandaşların mesai saatine bağlı kalmadan ödeme yapabilmesi için Akıllı Vezne uygulamasını Haziran 2026'da başlattı. İlk etaptaki 3 akıllı vezneyi biz ürettik ve kurduk.",
          "Vezneler belediyenin iki birimine hizmet veriyor: Su ve Kanalizasyon İşleri Müdürlüğü (ASKİM) ve Adıyaman Ulaşım. Cihazların donanımı ve yazılımı bu iki kurumun işlemlerine göre Adıyaman için özel olarak yapılandırıldı.",
        ],
      },
      {
        heading: 'Akıllı vezneler ve Yaman Kart yükleme noktaları',
        paragraphs: ['Kurduğumuz 3 akıllı vezne şu noktalarda hizmet veriyor:'],
        list: ['Altınşehir, Aryom AVM karşısı', 'Yeni Meydan', 'AKEM (Eski Şire Pazarı) yanı'],
      },
      {
        heading: 'Vatandaş akıllı veznede neler yapabiliyor?',
        list: [
          { label: 'Fatura ve borç ödeme', text: 'Fatura sorgulanır; vezne kurumun servisine bağlanarak borcu çeker, ödeme alınınca tahsilat kurumun sistemine işlenir.' },
          { label: 'Su kartı yükleme', text: "Su kartı okutulur; yükleme aynı şekilde ASKİM'in servisine bağlanarak yapılır." },
          { label: 'Yaman Kart yükleme', text: 'Ulaşım kartına bakiye yüklenir.' },
          { label: 'Tam kart satışı', text: 'Kartı olmayan vatandaş veznede yeni Yaman Kart satın alır.' },
        ],
      },
      {
        heading: 'Tek cihazda iki kurum: neden iki POS var?',
        paragraphs: [
          "Her vezne iki ayrı POS cihazıyla çalışıyor. Fatura ödemesi ve su kartı yüklemesi ASKİM'in, Yaman Kart işlemleri Adıyaman Ulaşım'ın POS cihazından geçiyor. Böylece iki kurumun tahsilatı aynı vezneden alınıyor ama birbirine karışmıyor.",
        ],
      },
      {
        heading: 'Ödeme yöntemleri',
        list: [
          { label: 'Nakit', text: 'Banknot alma ve verme ünitesi kâğıt para kabul eder.' },
          { label: 'Kart', text: 'Temaslı ve temassız fiziki POS ile kartla ödeme alınır.' },
        ],
      },
      {
        heading: 'Uzaktan güç yönetimi',
        paragraphs: [
          'Veznelerde SCADA tabanlı bir uzaktan güç yönetim modülü bulunuyor. Bu modülle aydınlatma ve cihazın gücü uzaktan açılıp kapatılabiliyor, dijital ve analog girişler uzaktan izleniyor.',
        ],
      },
      {
        heading: 'Donanım',
        table: {
          head: ['Bileşen', 'Açıklama'],
          rows: [
            ['Kabin', 'Dış mekân kabini'],
            ['Ekran', 'Dokunmatik kullanıcı ekranı'],
            ['Nakit', 'Banknot alma ve verme ünitesi'],
            ['Kartlı ödeme', '2 adet temaslı ve temassız fiziki POS (ASKİM ve Adıyaman Ulaşım için ayrı)'],
            ['Kart okuma', 'Standart kart okuma ünitesi (Mifare)'],
            ['Yazıcı', '80 mm termal yazıcı'],
            ['Ses', 'Seslendirme sistemi'],
            ['Güç', '1 kVA güç kaynağı'],
            ['Uzaktan güç yönetimi', 'SCADA: aydınlatmayı ve gücü uzaktan açıp kapatma, dijital ve analog girişleri izleme'],
            ['Güvenlik', 'Güvenlik kamerası'],
            ['Bağlantı', 'Network sistemi'],
            ['Destek', '1 yıl online destek'],
          ],
        },
      },
      {
        heading: 'Kurumunuz için akıllı vezne',
        paragraphs: [
          'Tahsilatı birden fazla birime ait olan belediyelerde veznenin ödeme birimleri ve yazılımı her birimin işlemine göre yapılandırılır. Hangi ödemeleri almak istediğinizi ve kurulum noktalarını iletin, size özel teklif hazırlayalım.',
        ],
        list: [
          { text: 'Ulaşım kartı dolum kiosku', href: '/kullanim-alanlari/ulasim-karti-dolum-kiosku/' },
          { text: 'Fatura ödeme kiosku', href: '/kullanim-alanlari/fatura-odeme-kiosku/' },
        ],
      },
    ],
    faq: [
      { q: 'Adıyaman akıllı veznelerde hangi işlemler yapılır?', a: 'Fatura ve borç sorgulama ve ödeme, su kartı yükleme, Yaman Kart yükleme ve tam kart satışı.' },
      { q: 'Kurduğunuz akıllı vezneler nerede?', a: "Altınşehir'de Aryom AVM karşısında, Yeni Meydan'da ve AKEM (Eski Şire Pazarı) yanında." },
      { q: 'Akıllı veznede hangi ödeme yöntemleri kullanılır?', a: 'Kâğıt para ve temaslı ya da temassız kartla ödeme yapılır.' },
      { q: 'Akıllı veznede neden iki POS cihazı var?', a: "Fatura ve su kartı tahsilatı ASKİM'e, ulaşım kartı tahsilatı Adıyaman Ulaşım'a ait. Her kurumun tahsilatı kendi POS cihazından geçer." },
      { q: 'Akıllı vezneler 7/24 çalışır mı?', a: 'Evet. Vezneler mesai saatine bağlı kalmadan gece gündüz hizmet veriyor.' },
    ],
  },
  {
    // Kullanıcı (17 Aralık 2026): 8 kiosk üretilip OSKİ'ye teslim edildi; 2'si Şahincili ve Cumhuriyet'te kuruldu, 6'sı sahaya
    // monte edilecek. Yeni noktalar kuruldukça "OSKİ kiosku nerede?" listesini, intro'yu, description'ı ve SSS'yi güncelle.
    // Mahalle, ilçe ve planlanan noktalar OSKİ'nin 17 Aralık 2026 Instagram duyurusundan (reel DhCenagIFoG): ilk noktalar
    // Altınordu Şahincili ve Cumhuriyet; planlanan: Fatsa Mustafa Kemal Paşa ve Dolunay, Ünye Kaledere ve Atatürk, Gölköy Kuşluvan.
    // Ödeme: nakit yok; POS banka kartı ve kredi kartı alır (OSKİ duyurusu ve kullanıcı, 17 Aralık 2026).
    // Reel sayfada iframe ile gösteriliyor (video OSKİ'nin hesabında kalıyor). Fotoğraf 2–4 bu videodan kesilen kareler.
    // oski.gov.tr/odemenoktalari haritasındaki "OSKİ KİOSK" noktaları (şube müdürlükleri vb.) bizim kurduğumuz kiosklar değil; yazılmaz.
    // Donanım ve yazılım (kullanıcı): 21 inç ekran, fiş yazıcısı; kabin ve saçak bizim üretim; Gora Yazılım Vezne Tahsilat Yazılımı,
    // OSKİ sistemine anlık bağlı; yangın, darbe ve vandalizm alarmı, uzaktan izleme. Kamera, POS, "OSKİ Dijital İşlem Merkezi 7/24"
    // ve "Su faturası öde, Borç sorgula, Su kartı yükle" yazıları fotoğrafta görünüyor. Fotoğrafın sol kenarındaki kişi ve yerdeki
    // çekiç kırpıldı. Logo: ordu.bel.tr footer-logo.png (lacivert, orijinal renk) ile oski.gov.tr mainlogo.png renkleri
    // değiştirilmeden yan yana birleştirildi (logolar/ordu-oski.png), beyaz zemin.
    slug: 'ordu-oski',
    name: 'Ordu Büyükşehir Belediyesi OSKİ',
    group: 'referanslar/ordu-oski',
    note: 'Su faturası ödeme, borç sorgulama ve su kartı yükleme yapan 8 kiosk',
    useCases: ['fatura-odeme-kiosku', 'belediye-siramatik-kiosku'],
    title: 'Ordu OSKİ Kiosku: Fatura Ödeme, Su Kartı Yükleme | Vectanom',
    description: "OSKİ için ürettiğimiz 8 kioskta su fatura sorgulama, fatura ödeme, su kartı yüklemesi. İlk 2 kiosk Ordu'da Şahincili ve Cumhuriyet'te kuruldu.",
    h1: 'Ordu OSKİ Kioskları: Su Faturası Ödeme, Borç Sorgulama ve Su Kartı Yükleme',
    intro: "Ordu Büyükşehir Belediyesi OSKİ (Ordu Su ve Kanalizasyon İdaresi) için 8 kiosk ürettik. Abone bu kiosklarda su faturasını öder, borcunu sorgular ve su kartına yükleme yapar; ödeme banka kartı veya kredi kartıyla alınır, kiosk fiş verir. İlk iki kiosk Altınordu'da Şahincili ve Cumhuriyet mahallelerinde kuruldu, 6 kiosk daha sahaya monte edilecek.",
    facts: [
      { value: '8', label: 'kiosk' },
      { value: '3', label: 'işlem tek cihazda' },
      { value: '7/24', label: 'hizmet' },
    ],
    sections: [
      {
        heading: 'Proje kapsamı',
        paragraphs: [
          "Ordu'da su faturası tahsilatını ve kartlı su sayaçlarının yüklemesini Ordu Büyükşehir Belediyesi'ne bağlı OSKİ yürütüyor. OSKİ için ürettiğimiz kiosklar fatura ödemeyi, borç sorgulamayı ve su kartı yüklemeyi tek cihazda topluyor. Abone vezne sırası beklemeden işlemini kioskta yapıyor.",
          'Kioskların donanımını, dış mekân kabinini ve saçağını biz ürettik. Kiosklar sahada "OSKİ Dijital İşlem Merkezi" adıyla hizmet veriyor.',
        ],
      },
      {
        heading: "Ordu'da OSKİ kioskları nerede?",
        paragraphs: ["8 kioskun tamamını OSKİ'ye teslim ettik. OSKİ'nin 17 Aralık 2026 tarihli duyurusuna göre ilk iki kiosk Altınordu'da hizmete girdi:"],
        list: ['Altınordu, Şahincili Mahallesi', 'Altınordu, Cumhuriyet Mahallesi'],
        after: [
          "Kalan kiosklar sahaya monte edilecek. OSKİ'nin duyurusuna göre sıradaki kurulumlar Fatsa'da Mustafa Kemal Paşa ve Dolunay, Ünye'de Kaledere ve Atatürk, Gölköy'de Kuşluvan mahallelerinde planlanıyor.",
        ],
      },
      {
        heading: 'OSKİ kioskunda neler yapılır?',
        list: [
          { label: 'Su faturası ödeme', text: 'Abone su faturasını banka kartı veya kredi kartıyla öder.' },
          { label: 'Borç sorgulama', text: "Abone borcunu TC kimlik numarası, abone numarası ya da sicil numarasıyla sorgular. Güncel borç OSKİ'nin sisteminden alınır ve ekranda görünür." },
          { label: 'Su kartı yükleme', text: 'Kartlı (ön ödemeli, EKS) su sayacının kartına yükleme yapılır. Yüklenecek tutar hazır tutar düğmelerinden seçilir ya da tuş takımıyla girilir.' },
          { label: 'Fiş', text: 'İşlem bitince kiosk yazıcıdan fiş verir.' },
        ],
      },
      {
        heading: 'Yazılım: OSKİ sistemine anlık bağlı',
        paragraphs: [
          "Kiosklar, Express Bilgisayar'ın yazılım şirketi Gora Yazılım'ın Vezne Tahsilat Yazılımı ile çalışıyor. Yazılım OSKİ'nin abone sistemine anlık bağlı: abonenin borcu sistemden o an okunuyor, kioskta yapılan ödeme ve su kartı yüklemesi de aynı anda OSKİ'nin sistemine geçiyor.",
        ],
      },
      {
        heading: 'Ödeme banka kartı veya kredi kartıyla',
        paragraphs: ['Kiosklarda nakit birimi yok. Ödeme, banka kartı ve kredi kartı kabul eden POS cihazından alınıyor.'],
      },
      {
        heading: 'Donanım ve güvenlik',
        table: {
          head: ['Bileşen', 'Açıklama'],
          rows: [
            ['Kabin', 'Saçaklı dış mekân kabini, OSKİ renkleri ve logolarıyla'],
            ['Ekran', '21 inç'],
            ['Ödeme', 'Banka kartı ve kredi kartı kabul eden POS cihazı'],
            ['Su kartı', 'Kartlı su sayacının (EKS) kartını okuyup yükleyen kart birimi'],
            ['Yazıcı', 'Fiş yazıcısı'],
            ['Alarm', 'Yangın, darbe ve vandalizm durumunda alarm verir'],
            ['Kamera', 'Saçağın altında güvenlik kamerası'],
            ['İzleme', 'Kiosklar uzaktan izlenir'],
          ],
        },
      },
      {
        heading: 'Su idareniz için fatura ve su kartı kiosku',
        paragraphs: [
          'Abone sistemi ve kartlı sayaç altyapısı her su idaresinde farklıdır. OSKİ projesinde olduğu gibi kiosk yazılımını kurumun abone sistemine bağlıyor, kart birimini sayaç altyapısına göre seçiyor, kabini kurumun renkleri ve logosuyla üretiyoruz. Hangi işlemleri kioska taşımak istediğinizi ve kurulum noktalarını iletin, size özel teklif hazırlayalım.',
        ],
        list: [
          { text: 'Fatura ödeme kiosku: özellikler ve ödeme seçenekleri', href: '/kullanim-alanlari/fatura-odeme-kiosku/' },
          { text: 'Belediyeler için kiosk: sıramatik, tahsilat ve akıllı vezne', href: '/kullanim-alanlari/belediye-siramatik-kiosku/' },
          { text: 'Benzer proje: Adıyaman Belediyesi akıllı vezne, fatura ödeme ve su kartı yükleme', href: '/referanslar/adiyaman-belediyesi/' },
        ],
      },
    ],
    faq: [
      { q: 'Ordu OSKİ kiosklarında hangi işlemler yapılır?', a: 'Su faturası ödenir, borç sorgulanır ve kartlı su sayacının kartına yükleme yapılır. İşlem sonunda kiosk fiş verir.' },
      { q: 'OSKİ kiosku nerede?', a: "İlk iki kiosk Altınordu'da Şahincili ve Cumhuriyet mahallelerinde kuruldu. OSKİ'nin duyurusuna göre sıradaki kiosklar Fatsa'da Mustafa Kemal Paşa ve Dolunay, Ünye'de Kaledere ve Atatürk, Gölköy'de Kuşluvan mahallelerine kurulacak." },
      { q: 'OSKİ su kartı kioskta yüklenir mi?', a: 'Evet. Kartlı (ön ödemeli) su sayacının kartı kioskta yüklenir; ödeme banka kartı veya kredi kartıyla alınır.' },
      { q: 'OSKİ kiosklarında nakitle ödeme yapılır mı?', a: 'Hayır. Kiosklarda nakit birimi yok; ödeme banka kartı veya kredi kartıyla alınır.' },
      { q: "Kioskta ödenen fatura OSKİ'nin sistemine hemen geçer mi?", a: "Evet. Kiosklar OSKİ'nin abone sistemine anlık bağlı; borç bilgisi sistemden o an okunur, ödeme de aynı anda sisteme işlenir." },
      { q: 'Su kartı (EKS) nedir?', a: 'Kartlı su sayacı (EKS) kullanan abone suyu önceden öder ve kartına yükler. Kioskta bu yükleme abonenin sayaç kartına yapılır.' },
      { q: "Ordu'da kaç OSKİ kiosku var?", a: "8 kiosk üretip OSKİ'ye teslim ettik. Bunların 2'si kuruldu, 6'sı sahaya monte edilecek." },
      { q: 'OSKİ kiosklarını kim üretti?', a: "Kioskları, dış mekân kabinlerini ve saçaklarını Vectanom (Express Bilgisayar) üretti. Kiosklar, Express Bilgisayar'ın yazılım şirketi Gora Yazılım'ın Vezne Tahsilat Yazılımı ile çalışıyor." },
    ],
    embed: {
      src: 'https://www.instagram.com/reel/DhCenagIFoG/embed/',
      href: 'https://www.instagram.com/reel/DhCenagIFoG/',
      title: "OSKİ'nin tanıtım videosu: kiosk dönemi başladı",
      caption: "OSKİ, su faturası ödeme, borç sorgulama ve su kartı yükleme yapılan kiosklarını 17 Aralık 2026'da bu videoyla duyurdu.",
    },
  },
  {
    // Kullanıcı (25 Aralık 2026): her modelden 1 adet. Donanım bilgisi DMO Tekno Katalog kayıtlarından (aynı gün okundu):
    // dmo.gov.tr/TeknoKatalog/Urun/Detay/5412450_1221761 (ATM-EDPTS-5000) ve 5412450_1218337 (ATM-EDPTS-3000); sözleşme 9.07.2027'ye kadar.
    // Madeni 5 TL katalogda yok; kullanıcı bildirdi (25 Aralık 2026): cihaz 5 TL madeni parayı da alır ve verir.
    // Katalogda 3000 için barkod okuyucu "YOK", fotoğrafta okuyucuya benzer bir birim var; netleşmeden yazılmaz.
    // Doğrulanmayanlar yazılmaz: teslim ve kurulum yeri, belediye sistemiyle bağlantı.
    // İşlem listesi kabinlerin üzerindeki yazılardan (fotoğraflar); kullanıcı eklenmesini istedi (25 Aralık 2026).
    // Logo: bayburt.bel.tr/upload/temelbilgiler/1663928848.svg (özgün renk).
    slug: 'bayburt-belediyesi',
    name: 'Bayburt Belediyesi',
    group: 'referanslar/bayburt-belediyesi',
    note: 'Su faturası, belediye vergileri ve su kartı yükleme için 2 akıllı vezne',
    useCases: ['fatura-odeme-kiosku', 'belediye-siramatik-kiosku'],
    title: 'Bayburt Belediyesi Akıllı Vezne Projesi | Vectanom',
    description: 'Bayburt Belediyesi akıllı vezneleri: su faturası, emlak, çevre temizlik ve ilan reklam vergisi ödeme, su kartı yükleme. Nakit ve kartlı iki model.',
    h1: 'Bayburt Belediyesi Akıllı Vezne Projesi',
    intro: 'Bayburt Belediyesi için iki farklı modelde toplam 2 akıllı vezne üretilmiştir. ATM-EDPTS-5000 modeli nakit ve kartla, ATM-EDPTS-3000 modeli yalnızca kartla ödeme kabul eder. Vatandaşlar su faturası, emlak vergisi, ilan reklam vergisi ve çevre temizlik vergisi ödemelerini akıllı vezneden yapar, su kartına kredi yükler.',
    facts: [
      { value: '2', label: 'akıllı vezne' },
      { value: '2', label: 'farklı model' },
      { value: '24 ay', label: 'garanti' },
    ],
    sections: [
      {
        heading: 'Akıllı veznede yapılan işlemler',
        paragraphs: ['Akıllı vezneler 7/24 hizmet verecek şekilde tasarlanmıştır. Cihazlarda aşağıdaki işlemler yapılır:'],
        list: ['Su faturası ödeme', 'Emlak vergisi ödeme', 'İlan reklam vergisi ödeme', 'Çevre temizlik vergisi ödeme', 'Su kartına kredi yükleme', 'Diğer belediye vergilerinin ödenmesi'],
        after: ['Dokunmatik ekranda bu işlemler "Fatura / Borç Ödeme" ve "Su Kartına Kredi Yükle" başlıkları altında sunulur.'],
      },
      {
        heading: 'Akıllı vezne modelleri ve teknik özellikleri',
        paragraphs: ['Her iki model de belediyenin kurumsal renkleriyle, aynı kabin tasarımında üretilmiştir. Modeller ödeme birimleri ve güç kaynağı bakımından ayrılır:'],
        table: {
          head: ['Özellik', 'ATM-EDPTS-5000', 'ATM-EDPTS-3000'],
          rows: [
            ['Kartla ödeme', 'Temaslı ve temassız POS', 'Temaslı ve temassız POS'],
            ['Kâğıt para', '5–200 TL arası banknot kabulü ve para üstü', 'Yok'],
            ['Madeni para', '25 kuruş, 50 kuruş, 1 TL ve 5 TL kabulü ve para üstü', 'Yok'],
            ['Kart okuma', 'Mifare', 'Mifare'],
            ['Yazıcı', '80 mm termal', '80 mm termal'],
            ['Güç kaynağı', '2 kVA', '1 kVA'],
          ],
        },
      },
      {
        heading: 'Nakit ödeme ve para üstü',
        paragraphs: ["ATM-EDPTS-5000 modelinde banknot ve madeni para üniteleri geri dönüşümlü çalışır. Tahsil edilen para, sonraki işlemlerde para üstü olarak kullanılabilir. Madeni para ünitesinin kapasitesi 1.900 adettir."],
      },
      {
        heading: 'Kabin, güvenlik ve uzaktan yönetim',
        paragraphs: ['Aşağıdaki özellikler her iki modelde de standart olarak sunulur:'],
        list: [
          { label: 'Kabin', text: 'İç ve dış ortam kullanımına uygun, 1–2 mm DKP sac gövdeli ve aydınlatmalıdır. Kaplamasında belediyenin logosu ve Bayburt Kalesi çizimi yer alır.' },
          { label: 'Kilit', text: 'Müdahale kapağı arkadan açılır ve çoklu kilitleme sistemiyle korunur.' },
          { label: 'Kamera', text: '3 adet IP kamera ve kamera kayıt ünitesi bulunur.' },
          { label: 'Alarm', text: 'Hırsızlığa karşı siren ve güvenlik sistemi bulunur.' },
          { label: 'Uzaktan yönetim', text: 'Cihazın enerjisi ve aydınlatması SCADA kartı üzerinden uzaktan yönetilir.' },
          { label: 'Bilgisayar', text: 'Intel i5 işlemci, 8 GB bellek, 120 GB SSD ve Windows 10 Professional işletim sistemi kullanılır.' },
          { label: 'Ses', text: 'Seslendirme sistemi bulunur.' },
          { label: 'Destek', text: '24 ay garanti ve 1 yıl online destek sağlanır.' },
        ],
      },
      {
        heading: 'DMO kataloğu üzerinden temin',
        paragraphs: ['İki model de Devlet Malzeme Ofisi (DMO) Tekno Katalog\'da yer almaktadır. Kamu kurumları cihazlara aşağıdaki ürün kodlarıyla ulaşabilir:'],
        list: [
          { label: 'ATM-EDPTS-5000', text: 'DMO ürün kodu 121812-K5058' },
          { label: 'ATM-EDPTS-3000', text: 'DMO ürün kodu 121304-K5058' },
        ],
        after: ['Tahsilat türlerinizi ve planlanan kurulum noktalarını iletmeniz hâlinde kurumunuza uygun model belirlenir ve size özel teklif hazırlanır.'],
      },
    ],
    faq: [
      { q: 'Bayburt Belediyesi akıllı veznelerinde hangi işlemler yapılır?', a: 'Su faturası, emlak vergisi, ilan reklam vergisi, çevre temizlik vergisi ve diğer belediye vergileri ödenir, su kartına kredi yüklenir.' },
      { q: 'Akıllı vezneler nakit ödeme kabul eder mi?', a: 'ATM-EDPTS-5000 modeli banknot ve madeni para kabul eder, para üstü verebilir. ATM-EDPTS-3000 modelinde ödeme yalnızca banka kartı veya kredi kartıyla alınır.' },
      { q: "Akıllı vezneler DMO üzerinden temin edilebilir mi?", a: 'Evet. Her iki model de DMO Tekno Katalog\'da yer almaktadır. Ürün kodu ATM-EDPTS-5000 için 121812-K5058, ATM-EDPTS-3000 için 121304-K5058\'dir.' },
    ],
  },
  { slug: 'necmettin-erbakan-universitesi', name: 'Necmettin Erbakan Üniversitesi', group: 'referanslar/necmettin-erbakan-universitesi', note: 'Üniversite kiosk projesi' },
  { slug: 'cukurova-havalimani', name: 'Çukurova Uluslararası Havalimanı', group: 'referanslar/cukurova-havalimani', note: 'Havalimanı kiosk projesi', useCases: ['havalimani-check-in-kiosku'] },
];
