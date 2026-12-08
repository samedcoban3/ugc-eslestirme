import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

// Sektör sayfaları (Görev 11) eklenince bu listeye NICHE_PAGES katılır.
const PATHS = ["/", "/kvkk"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "yearly",
    priority: path === "/" ? 1 : 0.3,
  }));
}
