export type Niche =
  | "Kozmetik & Bakım"
  | "Moda & Aksesuar"
  | "Teknoloji & Uygulama"
  | "Gıda & Takviye"
  | "Ev & Yaşam"
  | "Hizmet & Yerel İşletme";

export type VideoStyle =
  | "Kanca + Problem/Çözüm"
  | "Kutu Açılımı (Unboxing)"
  | "Kullanıcı Deneyimi (Testimonial)"
  | "Ürün Karşılaştırma / Trend";

export type Platform = "TikTok" | "Instagram Reels" | "Meta Reklam (Paid Ads)";

export type VideoPackage =
  | "1 Video (Test)"
  | "3 Video Paketi (Önerilen)"
  | "5 Video Paketi";

export interface BriefState {
  productDescription: string;
  niche: Niche;
  styles: VideoStyle[];
  platform: Platform;
  videoPackage: VideoPackage;
}

export interface DemoPreset {
  id: string;
  label: string;
  brief: BriefState;
}

export interface Creator {
  id: string;
  name: string;
  handle: string;
  age: number;
  city: string;
  initials: string;
  sceneLabel: string;
  cameraSpec: string;
  niches: Niche[];
  styles: VideoStyle[];
  platforms: Platform[];
  duration: string;
  sampleHook: string;
  sampleScript: {
    hook: string;
    body: string;
    cta: string;
  };
  turnaroundDays: string;
  pricePerVideo: number;
  completionRate: string;
  equipment: string;
  previewImage: string;
  keywords: string[];
  highlightMetric: string;
}

export interface MatchedCreator extends Creator {
  matchScore: number;
  matchReason: string;
}

export const NICHES: Niche[] = [
  "Kozmetik & Bakım",
  "Moda & Aksesuar",
  "Teknoloji & Uygulama",
  "Gıda & Takviye",
  "Ev & Yaşam",
  "Hizmet & Yerel İşletme",
];

export const VIDEO_STYLES: VideoStyle[] = [
  "Kanca + Problem/Çözüm",
  "Kutu Açılımı (Unboxing)",
  "Kullanıcı Deneyimi (Testimonial)",
  "Ürün Karşılaştırma / Trend",
];

export const PLATFORMS: Platform[] = [
  "TikTok",
  "Instagram Reels",
  "Meta Reklam (Paid Ads)",
];

export const VIDEO_PACKAGES: {
  id: VideoPackage;
  count: number;
  badge?: string;
}[] = [
  { id: "1 Video (Test)", count: 1 },
  { id: "3 Video Paketi (Önerilen)", count: 3, badge: "Önerilen" },
  { id: "5 Video Paketi", count: 5, badge: "%10 Avantaj" },
];

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: "cosmetics",
    label: "Kozmetik / Cilt Bakımı",
    brief: {
      productDescription:
        "Doğal içerikli C vitamini ve hyaluronik asit serumumuz var. TikTok ve Reels'te leke karşıtı etkisini samimi bir dille anlatacak dönüşüm odaklı video arıyoruz.",
      niche: "Kozmetik & Bakım",
      styles: ["Kanca + Problem/Çözüm", "Kullanıcı Deneyimi (Testimonial)"],
      platform: "TikTok",
      videoPackage: "3 Video Paketi (Önerilen)",
    },
  },
  {
    id: "saas",
    label: "Mobil Uygulama / SaaS",
    brief: {
      productDescription:
        "KOBİ'ler için fatura ve stok takibini tek ekrandan çözen mobil uygulamamız için ekran kaydı + yüz kamerası (split-screen) reklam videoları istiyoruz.",
      niche: "Teknoloji & Uygulama",
      styles: ["Kanca + Problem/Çözüm", "Ürün Karşılaştırma / Trend"],
      platform: "Meta Reklam (Paid Ads)",
      videoPackage: "3 Video Paketi (Önerilen)",
    },
  },
  {
    id: "food",
    label: "Gıda & İçecek / E-Ticaret",
    brief: {
      productDescription:
        "Şeker ilavesiz, yüksek proteinli soğuk kahve ve granola bar serimiz için ilk yudum tepkisi ve kutu açılışı odaklı enerjik videolar arıyoruz.",
      niche: "Gıda & Takviye",
      styles: ["Kutu Açılımı (Unboxing)", "Kullanıcı Deneyimi (Testimonial)"],
      platform: "Instagram Reels",
      videoPackage: "3 Video Paketi (Önerilen)",
    },
  },
];

export const CREATORS: Creator[] = [
  {
    id: "cr-selin",
    name: "Selin Karahan",
    handle: "@selin.ugc",
    age: 26,
    city: "İstanbul",
    initials: "SK",
    sceneLabel: "Gün Işığı • Makro Doku",
    cameraSpec: "4K 60FPS • LOG",
    niches: ["Kozmetik & Bakım", "Ev & Yaşam"],
    styles: ["Kanca + Problem/Çözüm", "Kullanıcı Deneyimi (Testimonial)"],
    platforms: ["TikTok", "Instagram Reels", "Meta Reklam (Paid Ads)"],
    duration: "0:28",
    sampleHook:
      "3 haftadır şu serumu kullanıyorum ve kimsenin söylemediği tek bir detayı fark ettim...",
    sampleScript: {
      hook: "0-3 sn: 'Sabahları cildin mat uyanıyorsa şu 2 adımı muhtemelen ters yapıyorsun.'",
      body: "3-20 sn: Yakın plan doku uygulaması, 14 günlük gün ışığı karşılaştırması.",
      cta: "20-28 sn: 'İlk siparişe özel seti bağlantıya dokunarak inceleyebilirsin.'",
    },
    turnaroundDays: "48 Saat",
    pricePerVideo: 2250,
    completionRate: "%99 Zamanında Teslim",
    equipment: "iPhone 15 Pro • Doğal Gün Işığı • DJI Mic 2",
    previewImage: "/photos/assets/img/photo-f194185160-960.jpg",
    keywords: [
      "serum",
      "cilt",
      "bakım",
      "kozmetik",
      "leke",
      "nemlendirici",
      "krem",
      "rutin",
      "doğal",
      "parlak",
    ],
    highlightMetric: "3x Kanca Dahil",
  },
  {
    id: "cr-kerem",
    name: "Kerem Yalçın",
    handle: "@keremdigital",
    age: 29,
    city: "Ankara",
    initials: "KY",
    sceneLabel: "Split-Screen • Uygulama Akışı",
    cameraSpec: "4K 60FPS • SCREEN+CAM",
    niches: ["Teknoloji & Uygulama", "Hizmet & Yerel İşletme"],
    styles: ["Kanca + Problem/Çözüm", "Ürün Karşılaştırma / Trend"],
    platforms: ["Meta Reklam (Paid Ads)", "TikTok"],
    duration: "0:32",
    sampleHook:
      "Hâlâ Excel'de saatlerce fatura kesiyorsan bu 20 saniyelik ekranı mutlaka izle.",
    sampleScript: {
      hook: "0-3 sn: 'Ay sonu muhasebe stresi yaşıyorsan telefondaki şu 1 tuşa bak.'",
      body: "3-24 sn: Üstte konuşan yüz, altta gerçek uygulama akışı (split-screen).",
      cta: "24-32 sn: '14 gün ücretsiz denemek için aşağıdaki butona dokun.'",
    },
    turnaroundDays: "48 Saat",
    pricePerVideo: 2500,
    completionRate: "%98 Zamanında Teslim",
    equipment: "iPhone 15 Pro Max • Røde Wireless • Softbox",
    previewImage: "/photos/assets/img/photo-f197345488-960.jpg",
    keywords: [
      "uygulama",
      "app",
      "saas",
      "yazılım",
      "fatura",
      "stok",
      "kobi",
      "ekran",
      "yapay zeka",
      "finans",
      "b2b",
    ],
    highlightMetric: "Split-Screen Uzmanı",
  },
  {
    id: "cr-defne",
    name: "Defne Aydın",
    handle: "@defneunbox",
    age: 23,
    city: "İzmir",
    initials: "DA",
    sceneLabel: "Tezgâh Üstü • ASMR Ses",
    cameraSpec: "4K 60FPS • STEREO",
    niches: ["Gıda & Takviye", "Kozmetik & Bakım"],
    styles: ["Kutu Açılımı (Unboxing)", "Kullanıcı Deneyimi (Testimonial)"],
    platforms: ["Instagram Reels", "TikTok"],
    duration: "0:24",
    sampleHook:
      "Şeker ilavesiz deyince tadı kötü olur sanmıştım ama ilk yudumda fikrim tamamen değişti.",
    sampleScript: {
      hook: "0-3 sn: Kutu açılış sesi + 'Öğleden sonra tatlı krizini bitiren paketi açıyoruz.'",
      body: "3-18 sn: Buzlu bardağa döküm yakın çekim, makro içerik tablosu vurgusu.",
      cta: "18-24 sn: 'Deneme paketini tükenmeden sepete ekle.'",
    },
    turnaroundDays: "3 Gün",
    pricePerVideo: 1950,
    completionRate: "%97 Zamanında Teslim",
    equipment: "iPhone 14 Pro • Makro Lens • Boya Yaka Mikrofon",
    previewImage: "/photos/assets/img/photo-f82684008-960.jpg",
    keywords: [
      "kahve",
      "gıda",
      "protein",
      "içecek",
      "şekersiz",
      "atıştırmalık",
      "granola",
      "takviye",
      "vitamin",
      "kutu",
    ],
    highlightMetric: "ASMR & Unboxing",
  },
  {
    id: "cr-mert",
    name: "Mert Demirtaş",
    handle: "@mert.creates",
    age: 31,
    city: "İstanbul",
    initials: "MD",
    sceneLabel: "Dış Mekân • Sokak Ritmi",
    cameraSpec: "4K 60FPS • GIMBAL",
    niches: ["Moda & Aksesuar", "Teknoloji & Uygulama"],
    styles: ["Ürün Karşılaştırma / Trend", "Kanca + Problem/Çözüm"],
    platforms: ["TikTok", "Meta Reklam (Paid Ads)"],
    duration: "0:26",
    sampleHook:
      "Pahalı markalarla birebir karşılaştırdım: Yarı fiyatına aynı kaliteyi veren tek model bu.",
    sampleScript: {
      hook: "0-3 sn: İki ürünü yan yana tutarak hızlı kesim: 'Hangisi 3 kat daha pahalı?'",
      body: "3-19 sn: Dikiş, kumaş ve su geçirmezlik testi. Dinamik altyazı temposu.",
      cta: "19-26 sn: 'Stoklar bitmeden detaylara hemen göz at.'",
    },
    turnaroundDays: "48 Saat",
    pricePerVideo: 2400,
    completionRate: "%98 Zamanında Teslim",
    equipment: "iPhone 15 Pro • Gimbal • Stüdyo Mikrofon",
    previewImage: "/photos/assets/img/photo-f186234749-960.jpg",
    keywords: [
      "moda",
      "giyim",
      "ayakkabı",
      "çanta",
      "aksesuar",
      "saat",
      "gözlük",
      "karşılaştırma",
      "erkek",
      "kalite",
    ],
    highlightMetric: "A/B Karşılaştırma",
  },
  {
    id: "cr-ece",
    name: "Ece Nur Yılmaz",
    handle: "@ecenur.ev",
    age: 34,
    city: "Eskişehir",
    initials: "EY",
    sceneLabel: "Yaşam Alanı • Sıcak Işık",
    cameraSpec: "4K 30FPS • NATURAL",
    niches: ["Ev & Yaşam", "Gıda & Takviye"],
    styles: ["Kullanıcı Deneyimi (Testimonial)", "Kutu Açılımı (Unboxing)"],
    platforms: ["Instagram Reels", "Meta Reklam (Paid Ads)"],
    duration: "0:35",
    sampleHook:
      "Küçük mutfaklarda tezgâhı dağıtmadan 2 dakikada hazırlık yapmanın en pratik yolunu buldum.",
    sampleScript: {
      hook: "0-3 sn: Dağınık tezgâh ve tek hamlede düzenli alan geçişi.",
      body: "3-26 sn: Günlük kullanım senaryosu, temizlik kolaylığı ve ses seviyesi gösterimi.",
      cta: "26-35 sn: 'Evinizde yer açmak için bağlantıya tıklayın.'",
    },
    turnaroundDays: "3 Gün",
    pricePerVideo: 1800,
    completionRate: "%99 Zamanında Teslim",
    equipment: "iPhone 14 Pro Max • Doğal Pencere Işığı",
    previewImage: "/photos/assets/img/photo-f141133109-960.jpg",
    keywords: [
      "ev",
      "mutfak",
      "dekorasyon",
      "düzen",
      "temizlik",
      "kahve makinesi",
      "yaşam",
      "anne",
      "aile",
      "pratik",
    ],
    highlightMetric: "%99 İlk Onay",
  },
  {
    id: "cr-baran",
    name: "Baran Özkan",
    handle: "@baranozkan.fit",
    age: 27,
    city: "Antalya",
    initials: "BÖ",
    sceneLabel: "Antrenman • Dinamik Kamera",
    cameraSpec: "4K 60FPS • ACTION",
    niches: ["Gıda & Takviye", "Moda & Aksesuar"],
    styles: ["Kanca + Problem/Çözüm", "Ürün Karşılaştırma / Trend"],
    platforms: ["TikTok", "Instagram Reels", "Meta Reklam (Paid Ads)"],
    duration: "0:25",
    sampleHook:
      "Antrenman sonrası şekerli içecekleri bıraktım; çantamdan ayırmadığım ikili artık bu.",
    sampleScript: {
      hook: "0-3 sn: Spor çantasından ürünü çıkarırken hızlı zoom ve net problem cümlesi.",
      body: "3-18 sn: Protein ve düşük kalori vurgusu, tadım anı ve etiket okuma.",
      cta: "18-25 sn: 'İlk kutuda tanışma avantajı seni bekliyor.'",
    },
    turnaroundDays: "24 Saat",
    pricePerVideo: 2100,
    completionRate: "%96 Zamanında Teslim",
    equipment: "iPhone 15 Pro • Action Mode • Kablosuz Yaka Mic",
    previewImage: "/photos/assets/img/photo-f82684008-960.jpg",
    keywords: [
      "spor",
      "protein",
      "supplement",
      "takviye",
      "fitness",
      "içecek",
      "enerji",
      "bar",
      "sağlıklı",
      "şekersiz",
    ],
    highlightMetric: "24 Saat Express",
  },
  {
    id: "cr-zeynep",
    name: "Zeynep Aksoy",
    handle: "@zeynep.style",
    age: 25,
    city: "İstanbul",
    initials: "ZA",
    sceneLabel: "Stüdyo Ayna • 3 Kombin",
    cameraSpec: "4K 60FPS • PORTRAIT",
    niches: ["Moda & Aksesuar", "Kozmetik & Bakım"],
    styles: ["Kutu Açılımı (Unboxing)", "Ürün Karşılaştırma / Trend"],
    platforms: ["Instagram Reels", "TikTok"],
    duration: "0:29",
    sampleHook:
      "Tek bir parçayı ofisten akşam yemeğine nasıl 3 farklı kombine uyarladım, izle.",
    sampleScript: {
      hook: "0-3 sn: 'Dolabında her şeye uyan o kurtarıcı parçayı hâlâ bulamadıysan...'",
      body: "3-22 sn: 3 hızlı kombin geçişi, kumaş dokusu ve kalıp detayı yakın çekim.",
      cta: "22-29 sn: 'Beden tablosu ve yeni sezon renkleri için tıkla.'",
    },
    turnaroundDays: "48 Saat",
    pricePerVideo: 2350,
    completionRate: "%98 Zamanında Teslim",
    equipment: "iPhone 15 Pro • Gün Işığı + Diffuser • DJI Mic",
    previewImage: "/photos/assets/img/photo-f186234749-960.jpg",
    keywords: [
      "kombin",
      "elbise",
      "çanta",
      "takı",
      "aksesuar",
      "moda",
      "kumaş",
      "butik",
      "kadın",
      "stil",
    ],
    highlightMetric: "Hızlı Geçiş Kurgusu",
  },
  {
    id: "cr-emre",
    name: "Emre Kılıç",
    handle: "@emrekilic.tech",
    age: 35,
    city: "İstanbul",
    initials: "EK",
    sceneLabel: "Masabaşı Stüdyo • B2B",
    cameraSpec: "SONY 4K • SHURE MV7",
    niches: ["Teknoloji & Uygulama", "Ev & Yaşam"],
    styles: ["Kullanıcı Deneyimi (Testimonial)", "Kanca + Problem/Çözüm"],
    platforms: ["Meta Reklam (Paid Ads)", "Instagram Reels"],
    duration: "0:34",
    sampleHook:
      "Ekibimizle haftada 6 saatimizi alan manuel işi şu otomasyonla 10 dakikaya indirdik.",
    sampleScript: {
      hook: "0-3 sn: Güven veren uzman tonu ile somut zaman tasarrufu vaadi.",
      body: "3-25 sn: Gerçek iş akışı demosu, rakamlarla öncesi/sonrası karşılaştırması.",
      cta: "25-34 sn: 'Canlı demoyu 1 dakikada incelemek için bağlantıya geçin.'",
    },
    turnaroundDays: "3 Gün",
    pricePerVideo: 2800,
    completionRate: "%100 Zamanında Teslim",
    equipment: "Sony ZV-E10 • Shure MV7 • İki Nokta Aydınlatma",
    previewImage: "/photos/assets/img/photo-f197345488-960.jpg",
    keywords: [
      "b2b",
      "saas",
      "otomasyon",
      "ofis",
      "teknoloji",
      "yazılım",
      "verimlilik",
      "akıllı ev",
      "cihaz",
    ],
    highlightMetric: "Sinema Lens + Stüdyo Ses",
  },
  {
    id: "cr-melis",
    name: "Melis Çelik",
    handle: "@melis.skin",
    age: 22,
    city: "Bursa",
    initials: "MÇ",
    sceneLabel: "Filtresiz Ön Kamera • Cilt",
    cameraSpec: "4K 60FPS • RAW SKIN",
    niches: ["Kozmetik & Bakım"],
    styles: ["Kullanıcı Deneyimi (Testimonial)", "Kanca + Problem/Çözüm"],
    platforms: ["TikTok", "Instagram Reels"],
    duration: "0:22",
    sampleHook:
      "Hassas cildim yüzünden hiçbir asitli ürünü kullanamıyordum ta ki bunu deneyene kadar.",
    sampleScript: {
      hook: "0-3 sn: Filtresiz ön kamera, doğal cilt dokusu ile güven veren ilk cümle.",
      body: "3-16 sn: Kızarıklık yatıştırıcı uygulama anı ve doku emilim testi.",
      cta: "16-22 sn: 'Hassas ciltler için seti hemen keşfet.'",
    },
    turnaroundDays: "48 Saat",
    pricePerVideo: 1650,
    completionRate: "%97 Zamanında Teslim",
    equipment: "iPhone 14 Pro • Doğal Pencere Işığı • Røde Mic",
    previewImage: "/photos/assets/img/photo-f194185160-960.jpg",
    keywords: [
      "cilt",
      "hassas",
      "akne",
      "leke",
      "serum",
      "güneş kremi",
      "kozmetik",
      "makyaj",
      "temizleyici",
    ],
    highlightMetric: "Organik TikTok Dili",
  },
  {
    id: "cr-can",
    name: "Caner Taşkın",
    handle: "@caner.local",
    age: 30,
    city: "İzmir",
    initials: "CT",
    sceneLabel: "Mekân İçi • Birinci Şahıs POV",
    cameraSpec: "4K 60FPS • POV",
    niches: ["Hizmet & Yerel İşletme", "Gıda & Takviye"],
    styles: ["Kullanıcı Deneyimi (Testimonial)", "Ürün Karşılaştırma / Trend"],
    platforms: ["Instagram Reels", "Meta Reklam (Paid Ads)", "TikTok"],
    duration: "0:27",
    sampleHook:
      "İzmir'de randevu bulmakta zorlanılan o hizmeti bu kez baştan sona deneyimledim.",
    sampleScript: {
      hook: "0-3 sn: Mekân girişi POV çekim + net fiyat/kalite merak kancası.",
      body: "3-20 sn: Hizmet süreci, ortam detayları ve samimi değerlendirme.",
      cta: "20-27 sn: 'İlk randevuya özel avantaj için mesaj atabilirsin.'",
    },
    turnaroundDays: "48 Saat",
    pricePerVideo: 2000,
    completionRate: "%98 Zamanında Teslim",
    equipment: "iPhone 15 Pro • Osmo Mobile 6 • Kablosuz Mic",
    previewImage: "/photos/assets/img/photo-f141133109-960.jpg",
    keywords: [
      "klinik",
      "diş",
      "restoran",
      "kafe",
      "otel",
      "hizmet",
      "yerel",
      "randevu",
      "izmir",
      "mekan",
    ],
    highlightMetric: "Mekân & POV Çekim",
  },
  {
    id: "cr-aylin",
    name: "Aylin Sönmez",
    handle: "@aylin.home",
    age: 37,
    city: "Ankara",
    initials: "AS",
    sceneLabel: "Ev Düzeni • Problem/Çözüm",
    cameraSpec: "4K 30FPS • DEMO",
    niches: ["Ev & Yaşam", "Hizmet & Yerel İşletme"],
    styles: ["Kanca + Problem/Çözüm", "Kutu Açılımı (Unboxing)"],
    platforms: ["Meta Reklam (Paid Ads)", "Instagram Reels"],
    duration: "0:30",
    sampleHook:
      "Çocuklu evde koltuk lekelerini 30 saniyede çıkaran o rutini sonunda paylaşabilirim.",
    sampleScript: {
      hook: "0-3 sn: Gerçek leke anı + 'Bunun için profesyonel yıkamaya gerek yok.'",
      body: "3-22 sn: Ürün uygulama ve anlık temizlenme sonucu, sesli anlatım.",
      cta: "22-30 sn: 'Evinizde denemek için güvenle sipariş verebilirsiniz.'",
    },
    turnaroundDays: "3 Gün",
    pricePerVideo: 2150,
    completionRate: "%99 Zamanında Teslim",
    equipment: "iPhone 15 • Yumuşak Gün Işığı • Stüdyo Yaka Mic",
    previewImage: "/photos/assets/img/photo-f194185160-960.jpg",
    keywords: [
      "temizlik",
      "leke",
      "ev",
      "koltuk",
      "halı",
      "deterjan",
      "çocuk",
      "aile",
      "organizer",
    ],
    highlightMetric: "Ev & Aile Kitlesi",
  },
  {
    id: "cr-deniz",
    name: "Deniz Arslan",
    handle: "@deniz.reels",
    age: 24,
    city: "İstanbul",
    initials: "DAr",
    sceneLabel: "Hızlı Kurgu • Stüdyo",
    cameraSpec: "4K 60FPS • JUMP-CUT",
    niches: ["Teknoloji & Uygulama", "Moda & Aksesuar", "Kozmetik & Bakım"],
    styles: [
      "Kutu Açılımı (Unboxing)",
      "Kanca + Problem/Çözüm",
      "Ürün Karşılaştırma / Trend",
    ],
    platforms: ["TikTok", "Meta Reklam (Paid Ads)", "Instagram Reels"],
    duration: "0:23",
    sampleHook:
      "Bu kutudan çıkan 3 parçanın neden haftalardır stokta kalmadığını şimdi anladım.",
    sampleScript: {
      hook: "0-3 sn: Dinamik kargo açılışı ve 'Herkesin sorduğu o kutu sonunda geldi.'",
      body: "3-17 sn: Hızlı jump-cut ile ürün detayları, kullanım kolaylığı ve ilk izlenim.",
      cta: "17-23 sn: 'Yeni stok açılmışken linkten hemen yakala.'",
    },
    turnaroundDays: "24 Saat",
    pricePerVideo: 2600,
    completionRate: "%98 Zamanında Teslim",
    equipment: "iPhone 15 Pro Max • Godox LED • DJI Mic 2",
    previewImage: "/photos/assets/img/photo-f186234749-960.jpg",
    keywords: [
      "kutu",
      "unboxing",
      "trend",
      "aksesuar",
      "kulaklık",
      "gadget",
      "hediye",
      "hızlı",
      "tiktok",
    ],
    highlightMetric: "24 Saat Hızlı Teslim",
  },
];

function tokenizeTurkish(text: string): string[] {
  return text
    .toLocaleLowerCase("tr-TR")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3);
}

export function matchCreators(brief: BriefState): MatchedCreator[] {
  const descTokens = tokenizeTurkish(brief.productDescription);

  const scored = CREATORS.map((creator, index) => {
    let rawScore = 50;

    const exactNiche = creator.niches.includes(brief.niche);
    if (exactNiche) {
      rawScore += 26;
    } else if (creator.niches.length >= 2) {
      rawScore += 6;
    }

    const matchingStyles = brief.styles.filter((s) =>
      creator.styles.includes(s)
    );
    if (brief.styles.length > 0) {
      rawScore += Math.round(
        (matchingStyles.length / brief.styles.length) * 14
      );
    } else {
      rawScore += 8;
    }

    const exactPlatform = creator.platforms.includes(brief.platform);
    if (exactPlatform) {
      rawScore += 6;
    }

    const searchable = [
      ...creator.keywords,
      creator.sampleHook.toLocaleLowerCase("tr-TR"),
      creator.sceneLabel.toLocaleLowerCase("tr-TR"),
    ].join(" ");

    let kwHits = 0;
    for (const token of descTokens) {
      if (searchable.includes(token)) {
        kwHits += 1;
      }
    }
    rawScore += Math.min(6, kwHits * 2);

    const clamped = Math.max(84, Math.min(98, rawScore - (index % 2)));

    const primaryStyle = matchingStyles[0] ?? creator.styles[0];
    const nicheLabel = exactNiche ? brief.niche : creator.niches[0];
    const reason = `${nicheLabel} kategorisinde "${primaryStyle}" kurgusuyla ${brief.platform} formatında çekimi ${creator.turnaroundDays} içinde teslim ediyor.`;

    return {
      ...creator,
      matchScore: clamped,
      matchReason: reason,
    };
  });

  return scored.sort((a, b) => {
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
    const aNiche = a.niches.includes(brief.niche) ? 1 : 0;
    const bNiche = b.niches.includes(brief.niche) ? 1 : 0;
    if (bNiche !== aNiche) return bNiche - aNiche;
    return a.pricePerVideo - b.pricePerVideo;
  });
}

export function formatTRY(amount: number): string {
  return `${amount.toLocaleString("tr-TR")} ₺`;
}

