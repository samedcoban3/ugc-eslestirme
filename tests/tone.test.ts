import { describe, expect, it } from "vitest";
import { TONES, frameTone } from "@/lib/tone";

describe("frameTone", () => {
  it("returns the same flat tone for the same id", () => {
    expect(frameTone("creator-1")).toBe(frameTone("creator-1"));
  });

  it("only returns flat background classes, never a gradient", () => {
    for (const id of ["a", "b", "c", "d", "e", "f"]) {
      const tone = frameTone(id);
      expect(TONES).toContain(tone);
      expect(tone).not.toMatch(/gradient|from-|to-/);
    }
  });
});
