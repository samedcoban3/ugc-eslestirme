import { describe, expect, it } from "vitest";
import { slugify } from "@/lib/slug";

describe("slugify", () => {
  it("Türkçe harfleri ASCII'ye çevirir", () => {
    expect(slugify("Ece Nur Yılmaz")).toBe("ece-nur-yilmaz");
    expect(slugify("Çağlar Şen İ")).toBe("caglar-sen-i");
  });
});
