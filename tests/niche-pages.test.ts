import { describe, expect, it } from "vitest";
import { NICHES } from "@/data/creators";
import { NICHE_PAGES, getNichePage } from "@/data/niche-pages";

describe("NICHE_PAGES", () => {
  it("6 kayıt ve benzersiz slug içerir", () => {
    expect(NICHE_PAGES).toHaveLength(6);
    expect(new Set(NICHE_PAGES.map((p) => p.slug)).size).toBe(6);
  });

  it("her niş tam bir sayfaya sahiptir ve her sayfa geçerli bir nişe bağlıdır", () => {
    for (const niche of NICHES) {
      expect(NICHE_PAGES.filter((p) => p.niche === niche)).toHaveLength(1);
    }
    for (const page of NICHE_PAGES) expect(NICHES).toContain(page.niche);
  });

  it("title ve description SEO sınırlarını aşmaz", () => {
    for (const p of NICHE_PAGES) {
      expect(p.title.length).toBeLessThanOrEqual(45);
      expect(p.description.length).toBeLessThanOrEqual(160);
      expect(p.description.length).toBeGreaterThanOrEqual(80);
    }
  });

  it("başlık ve açıklamalar sayfalar arasında özgündür", () => {
    expect(new Set(NICHE_PAGES.map((p) => p.title)).size).toBe(6);
    expect(new Set(NICHE_PAGES.map((p) => p.description)).size).toBe(6);
    expect(new Set(NICHE_PAGES.map((p) => p.intro)).size).toBe(6);
  });

  it("uydurma yüzde istatistiği içermez", () => {
    for (const p of NICHE_PAGES) {
      const text = [p.title, p.description, p.h1, p.intro, ...p.points, ...p.faqs.flatMap((f) => [f.q, f.a])].join(" ");
      expect(text).not.toMatch(/%|yüzde/i);
    }
  });
});

describe("getNichePage", () => {
  it("bilinen slug için sayfayı, bilinmeyen için undefined döner", () => {
    expect(getNichePage("kozmetik-bakim")?.niche).toBe("Kozmetik & Bakım");
    expect(getNichePage("yok")).toBeUndefined();
  });
});
