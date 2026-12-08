import type {
  BriefState,
  Niche,
  Platform,
  PublicCreator,
  Turnaround,
  VideoPackage,
  VideoStyle,
} from "@/data/creators";
import { safePhotoUrl } from "@/lib/photo";
import { slugify } from "@/lib/slug";
import { getAdminClient } from "@/lib/supabase-admin";
import type { BrandRequestInput, CreatorApplication } from "@/lib/validation";

const PUBLIC_COLUMNS =
  "id,slug,name,handle,city,niches,styles,platforms,price_per_video,turnaround,sample_video_url,bio,photo_url";

type CreatorRow = {
  id: string;
  slug: string;
  name: string;
  handle: string;
  city: string | null;
  niches: Niche[];
  styles: VideoStyle[];
  platforms: Platform[];
  price_per_video: number;
  turnaround: Turnaround;
  sample_video_url: string;
  bio: string;
  photo_url?: string | null;
  whatsapp?: string;
  email?: string;
  status?: string;
  created_at?: string;
};

function toPublic(r: CreatorRow): PublicCreator {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    handle: r.handle,
    city: r.city ?? "",
    niches: r.niches,
    styles: r.styles,
    platforms: r.platforms,
    pricePerVideo: r.price_per_video,
    turnaround: r.turnaround,
    sampleVideoUrl: r.sample_video_url,
    bio: r.bio,
    photoUrl: safePhotoUrl(r.photo_url),
  };
}

export type CreatorWithContact = PublicCreator & {
  whatsapp: string;
  email: string;
};

export type AdminCreatorRow = CreatorWithContact & {
  status: string;
  createdAt: string;
};

export type RequestStatus = "new" | "in_progress" | "done";

export type AdminRequestRow = {
  id: string;
  brandName: string;
  contact: string;
  niche: string;
  platform: string;
  status: RequestStatus;
  createdAt: string;
};

export type AdminRequestDetail = {
  id: string;
  brandName: string;
  contact: string;
  note: string | null;
  status: RequestStatus;
  createdAt: string;
  brief: BriefState;
  chosen: { creator: CreatorWithContact; score: number }[];
};

function fail(error: { message: string } | null): void {
  if (error) throw new Error(error.message);
}

export async function listApprovedCreators(): Promise<PublicCreator[]> {
  const { data, error } = await getAdminClient()
    .from("creators")
    .select(PUBLIC_COLUMNS)
    .eq("status", "approved");
  fail(error);
  return (data as CreatorRow[]).map(toPublic);
}

export async function listApprovedCreatorsWithContact(): Promise<
  CreatorWithContact[]
> {
  const { data, error } = await getAdminClient()
    .from("creators")
    .select(`${PUBLIC_COLUMNS},whatsapp,email`)
    .eq("status", "approved");
  fail(error);
  return (data as CreatorRow[]).map((r) => ({
    ...toPublic(r),
    whatsapp: r.whatsapp ?? "",
    email: r.email ?? "",
  }));
}

export async function insertCreatorApplication(
  input: CreatorApplication
): Promise<void> {
  const suffix = Math.random().toString(36).slice(2, 6);
  const slug = `${slugify(input.name) || "uretici"}-${suffix}`;
  const { error } = await getAdminClient()
    .from("creators")
    .insert({
      slug,
      name: input.name,
      handle: input.handle,
      city: input.city ?? null,
      whatsapp: input.whatsapp,
      email: input.email,
      niches: input.niches,
      styles: input.styles,
      platforms: input.platforms,
      price_per_video: input.pricePerVideo,
      turnaround: input.turnaround,
      sample_video_url: input.sampleVideoUrl,
      bio: input.bio,
      status: "pending",
    });
  fail(error);
}

export async function insertBrandRequest(
  input: BrandRequestInput,
  chosen: { creatorId: string; score: number }[]
): Promise<{ id: string }> {
  const db = getAdminClient();
  const { brief } = input;
  const { data, error } = await db
    .from("brand_requests")
    .insert({
      brand_name: input.brandName,
      contact: input.contact,
      product_description: brief.productDescription,
      niche: brief.niche,
      styles: brief.styles,
      platform: brief.platform,
      video_package: brief.videoPackage,
      budget_min: brief.budgetMin,
      budget_max: brief.budgetMax,
      note: input.note ?? null,
    })
    .select("id")
    .single();
  fail(error);
  const id = (data as { id: string }).id;
  if (chosen.length > 0) {
    const { error: linkError } = await db.from("request_creators").insert(
      chosen.map((c) => ({
        request_id: id,
        creator_id: c.creatorId,
        score: c.score,
        chosen: true,
      }))
    );
    fail(linkError);
  }
  return { id };
}

export async function hasRecentSubmission(
  table: "brand_requests" | "creators",
  contact: string
): Promise<boolean> {
  const column = table === "brand_requests" ? "contact" : "whatsapp";
  const since = new Date(Date.now() - 60_000).toISOString();
  const { count, error } = await getAdminClient()
    .from(table)
    .select("id", { count: "exact", head: true })
    .eq(column, contact)
    .gte("created_at", since);
  fail(error);
  return (count ?? 0) > 0;
}

export async function insertEvent(e: {
  name: string;
  sessionId: string;
  props?: Record<string, unknown>;
}): Promise<void> {
  const { error } = await getAdminClient()
    .from("events")
    .insert({ name: e.name, session_id: e.sessionId, props: e.props ?? {} });
  fail(error);
}

export async function countEvents(): Promise<Record<string, number>> {
  const { data, error } = await getAdminClient()
    .from("events")
    .select("name")
    .limit(50000);
  fail(error);
  const counts: Record<string, number> = {};
  for (const row of data as { name: string }[])
    counts[row.name] = (counts[row.name] ?? 0) + 1;
  return counts;
}

type RequestRowDb = {
  id: string;
  brand_name: string;
  contact: string;
  niche: string;
  platform: string;
  status: RequestStatus;
  created_at: string;
};

export async function listRequests(): Promise<AdminRequestRow[]> {
  const { data, error } = await getAdminClient()
    .from("brand_requests")
    .select("id,brand_name,contact,niche,platform,status,created_at")
    .order("created_at", { ascending: false })
    .limit(500);
  fail(error);
  return (data as RequestRowDb[]).map((r) => ({
    id: r.id,
    brandName: r.brand_name,
    contact: r.contact,
    niche: r.niche,
    platform: r.platform,
    status: r.status,
    createdAt: r.created_at,
  }));
}

export async function getRequest(
  id: string
): Promise<AdminRequestDetail | null> {
  const { data, error } = await getAdminClient()
    .from("brand_requests")
    .select(
      `*, request_creators(score, creators(${PUBLIC_COLUMNS},whatsapp,email))`
    )
    .eq("id", id)
    .maybeSingle();
  fail(error);
  if (!data) return null;
  const r = data as RequestRowDb & {
    note: string | null;
    product_description: string;
    styles: VideoStyle[];
    video_package: VideoPackage;
    budget_min: number;
    budget_max: number;
    request_creators: { score: number; creators: CreatorRow }[];
  };
  return {
    id: r.id,
    brandName: r.brand_name,
    contact: r.contact,
    note: r.note,
    status: r.status,
    createdAt: r.created_at,
    brief: {
      productDescription: r.product_description,
      niche: r.niche as Niche,
      styles: r.styles,
      platform: r.platform as Platform,
      videoPackage: r.video_package,
      budgetMin: r.budget_min,
      budgetMax: r.budget_max,
    },
    chosen: r.request_creators.map((rc) => ({
      score: rc.score,
      creator: {
        ...toPublic(rc.creators),
        whatsapp: rc.creators.whatsapp ?? "",
        email: rc.creators.email ?? "",
      },
    })),
  };
}

export async function setRequestStatus(
  id: string,
  status: RequestStatus
): Promise<void> {
  const { error } = await getAdminClient()
    .from("brand_requests")
    .update({ status })
    .eq("id", id);
  fail(error);
}

export async function listPendingCreators(): Promise<AdminCreatorRow[]> {
  const { data, error } = await getAdminClient()
    .from("creators")
    .select(`${PUBLIC_COLUMNS},whatsapp,email,status,created_at`)
    .eq("status", "pending")
    .order("created_at", { ascending: false });
  fail(error);
  return (data as CreatorRow[]).map((r) => ({
    ...toPublic(r),
    whatsapp: r.whatsapp ?? "",
    email: r.email ?? "",
    status: r.status ?? "pending",
    createdAt: r.created_at ?? "",
  }));
}

export async function setCreatorStatus(
  id: string,
  status: "approved" | "rejected"
): Promise<void> {
  const { error } = await getAdminClient()
    .from("creators")
    .update({ status })
    .eq("id", id);
  fail(error);
}
