import { describe, expect, it } from "vitest";
import {
  BUDGET_RANGES,
  DEFAULT_BRIEF,
  briefForMatch,
  budgetRangeIdFor,
} from "@/lib/brief";
import { briefSchema } from "@/lib/validation";

describe("BUDGET_RANGES", () => {
  it("has ordered, contiguous ranges", () => {
    BUDGET_RANGES.forEach((r, i) => {
      expect(r.min).toBeLessThan(r.max);
      if (i > 0) expect(r.min).toBe(BUDGET_RANGES[i - 1].max);
    });
  });
});

describe("budgetRangeIdFor", () => {
  it("returns the id of an exact range", () => {
    expect(budgetRangeIdFor(2000, 4000)).toBe("2-4");
  });

  it("returns custom when no range matches", () => {
    expect(budgetRangeIdFor(1500, 3000)).toBe("custom");
  });
});

describe("DEFAULT_BRIEF", () => {
  it("starts on the 2-4 budget range", () => {
    expect(budgetRangeIdFor(DEFAULT_BRIEF.budgetMin, DEFAULT_BRIEF.budgetMax)).toBe("2-4");
  });
});

describe("briefForMatch", () => {
  it("fills a short description so the brief passes validation", () => {
    const filled = briefForMatch(DEFAULT_BRIEF);
    expect(briefSchema.safeParse(filled).success).toBe(true);
    expect(filled.productDescription).toBe(
      `${DEFAULT_BRIEF.niche} ürünü için ${DEFAULT_BRIEF.platform} videosu`
    );
  });

  it("keeps a short description the user typed and pads it to a valid length", () => {
    const filled = briefForMatch({ ...DEFAULT_BRIEF, productDescription: "Ruj seti" });
    expect(filled.productDescription).toContain("Ruj seti");
    expect(briefSchema.safeParse(filled).success).toBe(true);
  });

  it("keeps a trimmed description of 10 or more characters", () => {
    const filled = briefForMatch({
      ...DEFAULT_BRIEF,
      productDescription: "  Doğal serum için video  ",
    });
    expect(filled.productDescription).toBe("Doğal serum için video");
  });
});
