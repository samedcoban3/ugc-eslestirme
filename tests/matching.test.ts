import { describe, expect, it } from "vitest";
import type { BriefState, MatchedCreator, PublicCreator } from "@/data/creators";
import {
  decideStatus,
  GOOD_MATCH_SCORE,
  MIN_GOOD_MATCHES,
  rankCreators,
  scoreCreator,
} from "@/lib/matching";

const brief: BriefState = {
  productDescription: "Doğal içerikli cilt bakım serumu için video lazım",
  niche: "Kozmetik & Bakım",
  styles: ["Kanca + Problem/Çözüm", "Kullanıcı Deneyimi (Testimonial)"],
  platform: "TikTok",
  videoPackage: "3 Video Paketi (Önerilen)",
  budgetMin: 1000,
  budgetMax: 2000,
};

const creator = (over: Partial<PublicCreator> = {}): PublicCreator => ({
  id: "c1",
  slug: "c1",
  name: "Test Üretici",
  handle: "@test",
  city: "İstanbul",
  niches: ["Kozmetik & Bakım"],
  styles: ["Kanca + Problem/Çözüm", "Kullanıcı Deneyimi (Testimonial)"],
  platforms: ["TikTok"],
  pricePerVideo: 2000,
  turnaround: "48 Saat",
  sampleVideoUrl: "https://example.com/v",
  bio: "Cilt bakımı videoları çekerim",
  ...over,
});

describe("scoreCreator", () => {
  it("tam eşleşme 97 verir", () => {
    expect(scoreCreator(brief, creator()).score).toBe(97);
  });

  it("yalnız niş+bütçe+3 gün 59 verir ve eşiğin altında kalır", () => {
    const c = creator({ styles: ["Kutu Açılımı (Unboxing)"], platforms: ["Instagram Reels"], turnaround: "3 Gün" });
    const { score } = scoreCreator(brief, c);
    expect(score).toBe(59);
    expect(score).toBeLessThan(GOOD_MATCH_SCORE);
  });

  it("bütçe aşımı kademeli düşer", () => {
    const base = { niches: ["Moda & Aksesuar" as const], styles: ["Kutu Açılımı (Unboxing)" as const], platforms: ["Instagram Reels" as const], turnaround: "3 Gün" as const };
    expect(scoreCreator(brief, creator({ ...base, pricePerVideo: 2000 })).score).toBe(24);
    expect(scoreCreator(brief, creator({ ...base, pricePerVideo: 3000 })).score).toBe(14);
    expect(scoreCreator(brief, creator({ ...base, pricePerVideo: 4000 })).score).toBe(4);
  });

  it("gerekçe yalnız gerçekten eşleşen bileşenleri anar", () => {
    const hit = scoreCreator(brief, creator()).reason;
    expect(hit).toContain("Kozmetik & Bakım");
    const miss = scoreCreator(brief, creator({ niches: ["Moda & Aksesuar"] })).reason;
    expect(miss).not.toContain("Kozmetik & Bakım");
  });
});

describe("istenen teslim süresi", () => {
  it("süre belirtilmezse eski puanlama aynen geçerli", () => {
    expect(scoreCreator({ ...brief, turnaround: "any" }, creator()).score).toBe(97);
  });

  it("istenen süre içinde teslim eden tam süre puanı alır", () => {
    expect(scoreCreator({ ...brief, turnaround: "48 Saat" }, creator({ turnaround: "48 Saat" })).score).toBe(100);
    expect(scoreCreator({ ...brief, turnaround: "48 Saat" }, creator({ turnaround: "24 Saat" })).score).toBe(100);
  });

  it("istenenden yavaş teslim eden kademeli düşer", () => {
    const b = { ...brief, turnaround: "24 Saat" as const };
    expect(scoreCreator(b, creator({ turnaround: "24 Saat" })).score).toBe(100);
    expect(scoreCreator(b, creator({ turnaround: "48 Saat" })).score).toBe(94);
    expect(scoreCreator(b, creator({ turnaround: "3 Gün" })).score).toBe(90);
  });
});

describe("rankCreators", () => {
  it("eşit puanda düşük fiyatlıyı öne alır", () => {
    const a = creator({ id: "a", pricePerVideo: 1800 });
    const b = creator({ id: "b", pricePerVideo: 1200 });
    expect(rankCreators(brief, [a, b]).map((c) => c.id)).toEqual(["b", "a"]);
  });

  it("boş havuzda [] döner", () => {
    expect(rankCreators(brief, [])).toEqual([]);
  });

  it("puana göre azalan sıralar", () => {
    const weak = creator({ id: "weak", niches: ["Moda & Aksesuar"] });
    const strong = creator({ id: "strong" });
    expect(rankCreators(brief, [weak, strong])[0].id).toBe("strong");
  });
});

describe("decideStatus", () => {
  const ranked = (scores: number[]): MatchedCreator[] =>
    scores.map((s, i) => ({ ...creator({ id: `r${i}` }), matchScore: s, matchReason: "" }));

  it("2 uygun adayda searching, 3'te matched döner", () => {
    expect(MIN_GOOD_MATCHES).toBe(3);
    expect(decideStatus(ranked([90, 80, 50]))).toBe("searching");
    expect(decideStatus(ranked([90, 80, 60]))).toBe("matched");
  });

  it("boş havuzda searching döner", () => {
    expect(decideStatus([])).toBe("searching");
  });
});
