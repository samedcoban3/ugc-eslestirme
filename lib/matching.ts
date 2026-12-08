import type {
  BriefState,
  MatchedCreator,
  PublicCreator,
  Turnaround,
} from "@/data/creators";

export const GOOD_MATCH_SCORE = 60;
export const MIN_GOOD_MATCHES = 3;

const WEIGHTS = { niche: 35, style: 20, platform: 15, budget: 20 } as const;

const TURNAROUND_POINTS: Record<Turnaround, number> = {
  "24 Saat": 10,
  "48 Saat": 7,
  "3 Gün": 4,
};

const RANK: Record<Turnaround, number> = { "24 Saat": 0, "48 Saat": 1, "3 Gün": 2 };

function turnaroundPoints(wanted: BriefState["turnaround"], actual: Turnaround): number {
  if (!wanted || wanted === "any") return TURNAROUND_POINTS[actual];
  const slower = RANK[actual] - RANK[wanted];
  if (slower <= 0) return 10;
  return slower === 1 ? 4 : 0;
}

function budgetPoints(price: number, budgetMax: number): number {
  if (price <= budgetMax) return WEIGHTS.budget;
  if (budgetMax <= 0) return 0;
  return WEIGHTS.budget * Math.max(0, 1 - (price - budgetMax) / budgetMax);
}

export function scoreCreator(
  brief: BriefState,
  creator: PublicCreator
): { score: number; reason: string } {
  const nicheHit = creator.niches.includes(brief.niche);
  const matchedStyles = brief.styles.filter((s) => creator.styles.includes(s));
  const platformHit = creator.platforms.includes(brief.platform);
  const withinBudget = creator.pricePerVideo <= brief.budgetMax;

  const stylePoints =
    brief.styles.length > 0
      ? (WEIGHTS.style * matchedStyles.length) / brief.styles.length
      : 0;

  const score = Math.round(
    (nicheHit ? WEIGHTS.niche : 0) +
      stylePoints +
      (platformHit ? WEIGHTS.platform : 0) +
      budgetPoints(creator.pricePerVideo, brief.budgetMax) +
      turnaroundPoints(brief.turnaround, creator.turnaround)
  );

  const parts: string[] = [];
  if (nicheHit) parts.push(`${brief.niche} kategorisinde çalışıyor`);
  if (matchedStyles.length > 0)
    parts.push(`"${matchedStyles[0]}" kurgusunda deneyimli`);
  if (platformHit) parts.push(`${brief.platform} için üretiyor`);
  if (withinBudget) parts.push("video başı fiyatı bütçenize uygun");
  parts.push(`${creator.turnaround} içinde teslim ediyor`);

  return { score, reason: `${parts.join(", ")}.` };
}

function tokens(text: string): string[] {
  return text
    .toLocaleLowerCase("tr-TR")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3);
}

function keywordHits(brief: BriefState, creator: PublicCreator): number {
  const haystack = `${creator.bio} ${creator.niches.join(" ")}`.toLocaleLowerCase(
    "tr-TR"
  );
  return tokens(brief.productDescription).filter((t) => haystack.includes(t))
    .length;
}

export function rankCreators(
  brief: BriefState,
  creators: PublicCreator[]
): MatchedCreator[] {
  return creators
    .map((c) => {
      const { score, reason } = scoreCreator(brief, c);
      return {
        creator: { ...c, matchScore: score, matchReason: reason },
        hits: keywordHits(brief, c),
      };
    })
    .sort((a, b) => {
      if (b.creator.matchScore !== a.creator.matchScore)
        return b.creator.matchScore - a.creator.matchScore;
      if (b.hits !== a.hits) return b.hits - a.hits;
      return a.creator.pricePerVideo - b.creator.pricePerVideo;
    })
    .map((x) => x.creator);
}

export function decideStatus(
  ranked: MatchedCreator[]
): "matched" | "searching" {
  const good = ranked.filter((c) => c.matchScore >= GOOD_MATCH_SCORE).length;
  return good >= MIN_GOOD_MATCHES ? "matched" : "searching";
}
