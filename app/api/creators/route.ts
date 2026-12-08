import {
  badRequest,
  bestEffort,
  isHoneypotFilled,
  ok,
  readJson,
  serverError,
} from "@/lib/api";
import {
  hasRecentSubmission,
  insertCreatorApplication,
  insertEvent,
} from "@/lib/repo";
import { creatorApplicationSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const body = await readJson(req);
  if (isHoneypotFilled(body)) return ok();
  const parsed = creatorApplicationSchema.safeParse(body);
  if (!parsed.success) return badRequest();
  try {
    if (await hasRecentSubmission("creators", parsed.data.whatsapp)) return ok();
    await insertCreatorApplication(parsed.data);
    await bestEffort(() =>
      insertEvent({ name: "creator_applied", sessionId: "server" })
    );
    return ok();
  } catch {
    return serverError();
  }
}
