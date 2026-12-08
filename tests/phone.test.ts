import { describe, expect, it } from "vitest";
import { normalizeTrPhone } from "@/lib/phone";

describe("normalizeTrPhone", () => {
  it.each(["0532 000 00 00", "+90 532 000 00 00", "532 000 00 00"])(
    "%s -> 905320000000",
    (input) => {
      expect(normalizeTrPhone(input)).toBe("905320000000");
    }
  );

  it("çöp metin null döner", () => {
    expect(normalizeTrPhone("abc")).toBeNull();
  });

  it("sabit hat (5 ile başlamayan) null döner", () => {
    expect(normalizeTrPhone("0212 000 00 00")).toBeNull();
  });
});
