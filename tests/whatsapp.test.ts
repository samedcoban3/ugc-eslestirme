import { describe, expect, it } from "vitest";
import type { BriefState } from "@/data/creators";
import { creatorMessage, waLink } from "@/lib/whatsapp";

const brief: BriefState = {
  productDescription: "Doğal içerikli cilt bakım serumu için video lazım",
  niche: "Kozmetik & Bakım",
  styles: ["Kanca + Problem/Çözüm"],
  platform: "TikTok",
  videoPackage: "3 Video Paketi (Önerilen)",
  budgetMin: 1500,
  budgetMax: 3000,
};

describe("waLink", () => {
  it("geçerli numarayı wa.me bağlantısına çevirir", () => {
    expect(waLink("0532 000 00 00", "Merhaba")).toBe(
      "https://wa.me/905320000000?text=Merhaba"
    );
  });

  it("geçersiz numarada null döner", () => {
    expect(waLink("abc", "x")).toBeNull();
  });

  it("metni URL-encode eder (boşluk ve Türkçe harf)", () => {
    expect(waLink("0532 000 00 00", "Merhaba dünya")).toContain(
      "text=Merhaba%20d%C3%BCnya"
    );
  });
});

describe("creatorMessage", () => {
  it("marka adını ve bütçe aralığını içerir", () => {
    const msg = creatorMessage("Acme Kozmetik", brief, "Selin");
    expect(msg).toContain("Selin");
    expect(msg).toContain("Acme Kozmetik");
    expect(msg).toContain("1.500");
    expect(msg).toContain("3.000");
    expect(msg).toContain("TikTok");
  });
});
