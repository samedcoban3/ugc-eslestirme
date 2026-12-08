import { describe, expect, it } from "vitest";
import { SITE_URL } from "@/lib/config";
import {
  breadcrumbLd,
  faqLd,
  organizationLd,
  serializeJsonLd,
} from "@/lib/jsonld";

describe("jsonld", () => {
  it("faqLd FAQPage tipini ve soru sayısı kadar mainEntity üretir", () => {
    const ld = faqLd([
      { q: "Soru 1?", a: "Cevap 1" },
      { q: "Soru 2?", a: "Cevap 2" },
    ]) as { "@type": string; mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(ld["@type"]).toBe("FAQPage");
    expect(ld.mainEntity).toHaveLength(2);
    expect(ld.mainEntity[0].name).toBe("Soru 1?");
    expect(ld.mainEntity[0].acceptedAnswer.text).toBe("Cevap 1");
  });

  it("serializeJsonLd '<' karakterini kaçırır", () => {
    const out = serializeJsonLd({ name: "</script><b>" });
    expect(out).not.toContain("<");
    expect(JSON.parse(out).name).toBe("</script><b>");
  });

  it("breadcrumbLd position değerleri 1'den başlar ve URL'ler mutlaktır", () => {
    const ld = breadcrumbLd([
      { name: "Ana sayfa", path: "/" },
      { name: "Kozmetik", path: "/ugc/kozmetik-bakim" },
    ]) as { itemListElement: { position: number; item: string }[] };
    expect(ld.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(ld.itemListElement[1].item).toBe(`${SITE_URL}/ugc/kozmetik-bakim`);
  });

  it("organizationLd site adresini içerir", () => {
    const ld = organizationLd() as { "@type": string; url: string };
    expect(ld["@type"]).toBe("Organization");
    expect(ld.url).toBe(SITE_URL);
  });
});
