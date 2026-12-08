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
  /** İstenen en uzun teslim süresi; verilmezse ya da "any" ise süre filtresi yok. */
  turnaround?: Turnaround | "any";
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
  photoUrl?: string;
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

export function formatTRY(amount: number): string {
  return `${amount.toLocaleString("tr-TR")} ₺`;
}

