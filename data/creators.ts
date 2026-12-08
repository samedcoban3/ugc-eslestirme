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
  budgetMin: number;
  budgetMax: number;
}

export interface DemoPreset {
  id: string;
  label: string;
  brief: BriefState;
}

export type Turnaround = "24 Saat" | "48 Saat" | "3 Gün";

export const TURNAROUNDS: Turnaround[] = ["24 Saat", "48 Saat", "3 Gün"];

export interface PublicCreator {
  id: string;
  slug: string;
  name: string;
  handle: string;
  city: string;
  niches: Niche[];
  styles: VideoStyle[];
  platforms: Platform[];
  pricePerVideo: number;
  turnaround: Turnaround;
  sampleVideoUrl: string;
  bio: string;
}

export interface MatchedCreator extends PublicCreator {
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
      budgetMin: 1500,
      budgetMax: 3000,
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
      budgetMin: 1500,
      budgetMax: 3000,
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
      budgetMin: 1500,
      budgetMax: 3000,
    },
  },
];

export function formatTRY(amount: number): string {
  return `${amount.toLocaleString("tr-TR")} ₺`;
}

