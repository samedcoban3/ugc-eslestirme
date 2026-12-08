import { describe, expect, it } from "vitest";
import { safePhotoUrl } from "@/lib/photo";

describe("safePhotoUrl", () => {
  it("accepts https urls", () => {
    expect(safePhotoUrl("https://example.com/a.jpg")).toBe("https://example.com/a.jpg");
  });

  it("accepts site-relative paths", () => {
    expect(safePhotoUrl("/photos/a.jpg")).toBe("/photos/a.jpg");
  });

  it("rejects missing, http, javascript and protocol-relative values", () => {
    for (const bad of [null, undefined, "", "http://example.com/a.jpg", "javascript:alert(1)", "//evil.com/a.jpg"]) {
      expect(safePhotoUrl(bad)).toBeUndefined();
    }
  });
});
