import type { MatchedCreator } from "@/data/creators";
import { badRequest, bestEffort, readJson, serverError } from "@/lib/api";
import { decideStatus, rankCreators } from "@/lib/matching";
import { insertEvent, listApprovedCreators } from "@/lib/repo";
import { briefSchema } from "@/lib/validation";

const MAX_RESULTS = 12;

/** İletişim bilgisi sızmasın diye alanlar tek tek seçilir. */
function toPublicMatch(c: MatchedCreator): MatchedCreator {
  return {
    id: c.id,
    slug: c.slug,
    name: c.name,
    handle: c.handle,
    city: c.city,
    niches: c.niches,
    styles: c.styles,
    platforms: c.platforms,
    pricePerVideo: c.pricePerVideo,
    turnaround: c.turnaround,
    sampleVideoUrl: c.sampleVideoUrl,
    bio: c.bio,
    photoUrl: c.photoUrl,
    matchScore: c.matchScore,
    matchReason: c.matchReason,
  };
}

export async function POST(req: Request) {
  const parsed = briefSchema.safeParse(await readJson(req));
  if (!parsed.success) return badRequest();
  const brief = parsed.data;
  try {
    const ranked = rankCreators(brief, await listApprovedCreators());
    const status = decideStatus(ranked);
    await bestEffort(() =>
      insertEvent({
        name: "brief_matched",
        sessionId: "server",
        props: { niche: brief.niche, platform: brief.platform, status },
      })
    );
    return Response.json({
      status,
      creators: status === "matched" ? ranked.slice(0, MAX_RESULTS).map(toPublicMatch) : [],
    });
  } catch {
    return serverError();
  }
}
