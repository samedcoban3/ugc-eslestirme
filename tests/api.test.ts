import { beforeEach, describe, expect, it, vi } from "vitest";
import type { PublicCreator } from "@/data/creators";

vi.mock("@/lib/repo", () => ({
  listApprovedCreators: vi.fn(),
  insertBrandRequest: vi.fn(),
  insertCreatorApplication: vi.fn(),
  hasRecentSubmission: vi.fn(),
  insertEvent: vi.fn(),
}));

import * as repo from "@/lib/repo";
import { POST as matchPost } from "@/app/api/match/route";
import { POST as requestsPost } from "@/app/api/requests/route";
import { POST as creatorsPost } from "@/app/api/creators/route";
import { POST as eventsPost } from "@/app/api/events/route";

const ID_A = "11111111-1111-4111-8111-111111111111";
const ID_B = "22222222-2222-4222-8222-222222222222";
const ID_C = "33333333-3333-4333-8333-333333333333";
const ID_UNKNOWN = "99999999-9999-4999-8999-999999999999";

const brief = {
  productDescription: "Doğal içerikli cilt bakım serumu için video lazım",
  niche: "Kozmetik & Bakım",
  styles: ["Kanca + Problem/Çözüm"],
  platform: "TikTok",
  videoPackage: "3 Video Paketi (Önerilen)",
  budgetMin: 1000,
  budgetMax: 2000,
};

const pub = (id: string): PublicCreator => ({
  id,
  slug: `slug-${id.slice(0, 4)}`,
  name: "Üretici",
  handle: "@u",
  city: "İstanbul",
  niches: ["Kozmetik & Bakım"],
  styles: ["Kanca + Problem/Çözüm"],
  platforms: ["TikTok"],
  pricePerVideo: 1500,
  turnaround: "48 Saat",
  sampleVideoUrl: "https://example.com/v",
  bio: "Cilt bakımı",
});

const post = (handler: (r: Request) => Promise<Response>, body: unknown) =>
  handler(
    new Request("http://localhost/api", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })
  );

const application = {
  name: "Selin Karahan",
  handle: "@selin.ugc",
  whatsapp: "0532 000 00 00",
  email: "selin@example.com",
  niches: ["Kozmetik & Bakım"],
  styles: ["Kanca + Problem/Çözüm"],
  platforms: ["TikTok"],
  pricePerVideo: 2000,
  turnaround: "48 Saat",
  sampleVideoUrl: "https://example.com/video",
  bio: "Cilt bakımı",
  consent: true,
};

const request = {
  brief,
  brandName: "Marka",
  contact: "0532 000 00 00",
  consent: true,
  chosenCreatorIds: [] as string[],
};

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(repo.listApprovedCreators).mockResolvedValue([]);
  vi.mocked(repo.hasRecentSubmission).mockResolvedValue(false);
  vi.mocked(repo.insertBrandRequest).mockResolvedValue({ id: "r1" });
  vi.mocked(repo.insertCreatorApplication).mockResolvedValue();
  vi.mocked(repo.insertEvent).mockResolvedValue();
});

describe("POST /api/match", () => {
  it("boş havuzda status 'searching' ve creators [] döner", async () => {
    const res = await post(matchPost, brief);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "searching", creators: [] });
  });

  it("3 uygun adayda 'matched' döner ve yanıtta iletişim alanı yoktur", async () => {
    const leaky = [ID_A, ID_B, ID_C].map((id) => ({
      ...pub(id),
      whatsapp: "905320000000",
      email: "gizli@example.com",
    }));
    vi.mocked(repo.listApprovedCreators).mockResolvedValue(leaky);
    const res = await post(matchPost, brief);
    const text = await res.text();
    expect(JSON.parse(text).status).toBe("matched");
    expect(JSON.parse(text).creators).toHaveLength(3);
    expect(text).not.toContain("whatsapp");
    expect(text).not.toContain("email");
    expect(text).not.toContain("gizli@example.com");
  });

  it("budgetMax < budgetMin için 400 döner", async () => {
    const res = await post(matchPost, { ...brief, budgetMin: 3000, budgetMax: 1000 });
    expect(res.status).toBe(400);
    expect(typeof (await res.json()).error).toBe("string");
  });
});

describe("POST /api/requests", () => {
  it("honeypot doluysa 200 döner ve kayıt yazmaz", async () => {
    const res = await post(requestsPost, { ...request, website: "http://spam.example" });
    expect(res.status).toBe(200);
    expect(repo.insertBrandRequest).not.toHaveBeenCalled();
  });

  it("yinelenen iletişimde 200 döner ve kayıt yazmaz", async () => {
    vi.mocked(repo.hasRecentSubmission).mockResolvedValue(true);
    const res = await post(requestsPost, request);
    expect(res.status).toBe(200);
    expect(repo.insertBrandRequest).not.toHaveBeenCalled();
  });

  it("consent false ise 400 döner", async () => {
    const res = await post(requestsPost, { ...request, consent: false });
    expect(res.status).toBe(400);
    expect(repo.insertBrandRequest).not.toHaveBeenCalled();
  });

  it("havuzda olmayan seçili id sessizce atılır", async () => {
    vi.mocked(repo.listApprovedCreators).mockResolvedValue([pub(ID_A)]);
    const res = await post(requestsPost, { ...request, chosenCreatorIds: [ID_A, ID_UNKNOWN] });
    expect(res.status).toBe(200);
    const chosen = vi.mocked(repo.insertBrandRequest).mock.calls[0][1];
    expect(chosen.map((c) => c.creatorId)).toEqual([ID_A]);
    expect(typeof chosen[0].score).toBe("number");
  });

  it("havuz boşken seçili üretici olmadan talep kaydedilir", async () => {
    const res = await post(requestsPost, request);
    expect(res.status).toBe(200);
    expect(vi.mocked(repo.insertBrandRequest).mock.calls[0][1]).toEqual([]);
  });
});

describe("POST /api/creators", () => {
  it("geçerli başvuruyu kaydeder", async () => {
    const res = await post(creatorsPost, application);
    expect(res.status).toBe(200);
    expect(repo.insertCreatorApplication).toHaveBeenCalledTimes(1);
  });

  it("honeypot doluysa kayıt yazmaz", async () => {
    const res = await post(creatorsPost, { ...application, website: "x" });
    expect(res.status).toBe(200);
    expect(repo.insertCreatorApplication).not.toHaveBeenCalled();
  });

  it("geçersiz whatsapp için 400 döner", async () => {
    const res = await post(creatorsPost, { ...application, whatsapp: "abc" });
    expect(res.status).toBe(400);
  });
});

describe("POST /api/events", () => {
  it("bilinmeyen olay adı için 400 döner", async () => {
    const res = await post(eventsPost, { name: "hack", sessionId: "s1" });
    expect(res.status).toBe(400);
    expect(repo.insertEvent).not.toHaveBeenCalled();
  });

  it("izinli olayı kaydeder", async () => {
    const res = await post(eventsPost, { name: "brief_started", sessionId: "s1" });
    expect(res.status).toBe(200);
    expect(repo.insertEvent).toHaveBeenCalledTimes(1);
  });
});
