import { z } from "zod";
import { badRequest, ok, readJson, serverError } from "@/lib/api";
import { insertEvent } from "@/lib/repo";

const eventSchema = z.object({
  name: z.enum(["brief_started", "brief_matched", "creator_apply_opened"]),
  sessionId: z.string().min(1).max(64),
  props: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(req: Request) {
  const parsed = eventSchema.safeParse(await readJson(req));
  if (!parsed.success) return badRequest();
  try {
    await insertEvent(parsed.data);
    return ok();
  } catch {
    return serverError();
  }
}
