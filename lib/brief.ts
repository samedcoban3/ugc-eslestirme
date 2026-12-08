import {
  NICHES,
  PLATFORMS,
  VIDEO_PACKAGES,
  VIDEO_STYLES,
  type BriefState,
} from "@/data/creators";

export interface BudgetRange {
  id: string;
  label: string;
  min: number;
  max: number;
}

export const BUDGET_RANGES: BudgetRange[] = [
  { id: "1-2", label: "₺1.000–2.000", min: 1000, max: 2000 },
  { id: "2-4", label: "₺2.000–4.000", min: 2000, max: 4000 },
  { id: "4-8", label: "₺4.000–8.000", min: 4000, max: 8000 },
  { id: "8+", label: "₺8.000 ve üzeri", min: 8000, max: 20000 },
];

const DEFAULT_RANGE = BUDGET_RANGES[1];

export const DEFAULT_BRIEF: BriefState = {
  productDescription: "",
  niche: NICHES[0],
  styles: [VIDEO_STYLES[0]],
  platform: PLATFORMS[0],
  videoPackage: VIDEO_PACKAGES.find((p) => p.id.includes("Önerilen"))!.id,
  budgetMin: DEFAULT_RANGE.min,
  budgetMax: DEFAULT_RANGE.max,
  turnaround: "any",
};

export function budgetRangeIdFor(min: number, max: number): string {
  return BUDGET_RANGES.find((r) => r.min === min && r.max === max)?.id ?? "custom";
}

export function briefForMatch(brief: BriefState): BriefState {
  const description = brief.productDescription.trim();
  const fallback = `${brief.niche} ürünü için ${brief.platform} videosu`;
  return {
    ...brief,
    productDescription:
      description.length >= 10
        ? description
        : description
          ? `${description} — ${fallback}`
          : fallback,
  };
}
