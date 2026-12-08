import {
  badRequest,
  bestEffort,
  isHoneypotFilled,
  ok,
  readJson,
  serverError,
} from "@/lib/api";
import { rankCreators } from "@/lib/matching";
import {
  hasRecentSubmission,
  insertBrandRequest,
  insertEvent,
  listApprovedCreators,
} from "@/lib/repo";
import { requestSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const body = await readJson(req);
  if (isHoneypotFilled(body)) return ok();
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) return badRequest();
  const input = parsed.data;
  try {
    if (await hasRecentSubmission("brand_requests", input.contact)) return ok();
    const ranked = rankCreators(input.brief, await listApprovedCreators());
    const byId = new Map(ranked.map((c) => [c.id, c]));
    const chosen = [...new Set(input.chosenCreatorIds)]
      .filter((id) => byId.has(id))
      .map((id) => ({ creatorId: id, score: byId.get(id)!.matchScore }));
    await insertBrandRequest(input, chosen);
    await bestEffort(() =>
      insertEvent({
        name: "request_submitted",
        sessionId: "server",
        props: { niche: input.brief.niche, chosen: chosen.length },
      })
    );
    return ok();
  } catch {
    return serverError();
  }
}
