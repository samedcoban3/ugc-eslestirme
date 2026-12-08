import { describe, expect, it } from "vitest";
import {
  briefSchema,
  creatorApplicationSchema,
  requestSchema,
} from "@/lib/validation";

const brief = {
  productDescription: "Doğal içerikli cilt bakım serumu için video lazım",
  niche: "Kozmetik & Bakım",
  styles: ["Kanca + Problem/Çözüm"],
  platform: "TikTok",
  videoPackage: "3 Video Paketi (Önerilen)",
  budgetMin: 1000,
  budgetMax: 2000,
};

const application = {
  name: "Selin Karahan",
  handle: "@selin.ugc",
  city: "İstanbul",
  whatsapp: "0532 000 00 00",
  email: "selin@example.com",
  niches: ["Kozmetik & Bakım"],
  styles: ["Kanca + Problem/Çözüm"],
  platforms: ["TikTok"],
  pricePerVideo: 2000,
  turnaround: "48 Saat",
  sampleVideoUrl: "https://example.com/video",
  bio: "Cilt bakımı videoları",
  consent: true,
};

describe("briefSchema", () => {
  it("geçerli brief'i kabul eder", () => {
    expect(briefSchema.safeParse(brief).success).toBe(true);
  });
  it("teslim süresi filtresini kabul eder, verilmezse atlar, geçersizi reddeder", () => {
    expect(briefSchema.safeParse({ ...brief, turnaround: "24 Saat" }).success).toBe(true);
    expect(briefSchema.safeParse({ ...brief, turnaround: "any" }).success).toBe(true);
    expect(briefSchema.safeParse(brief).success).toBe(true);
    expect(briefSchema.safeParse({ ...brief, turnaround: "1 Saat" }).success).toBe(false);
  });

  it("budgetMax < budgetMin reddedilir", () => {
    expect(briefSchema.safeParse({ ...brief, budgetMin: 3000, budgetMax: 1000 }).success).toBe(false);
  });
  it("çok kısa ürün açıklaması reddedilir", () => {
    expect(briefSchema.safeParse({ ...brief, productDescription: "kısa" }).success).toBe(false);
  });
});

describe("requestSchema", () => {
  const request = { brief, brandName: "Marka", contact: "0532 000 00 00", consent: true, chosenCreatorIds: [] };
  it("boş chosenCreatorIds kabul edilir", () => {
    expect(requestSchema.safeParse(request).success).toBe(true);
  });
  it("consent:false reddedilir", () => {
    expect(requestSchema.safeParse({ ...request, consent: false }).success).toBe(false);
  });
});

describe("creatorApplicationSchema", () => {
  it("geçerli başvuruyu kabul eder", () => {
    expect(creatorApplicationSchema.safeParse(application).success).toBe(true);
  });
  it("geçersiz whatsapp reddedilir", () => {
    expect(creatorApplicationSchema.safeParse({ ...application, whatsapp: "abc" }).success).toBe(false);
  });
  it("consent:false reddedilir", () => {
    expect(creatorApplicationSchema.safeParse({ ...application, consent: false }).success).toBe(false);
  });
});
