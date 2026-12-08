import type { MetadataRoute } from "next";
import { NICHE_PAGES } from "@/data/niche-pages";
import { SITE_URL } from "@/lib/config";

const PATHS = [
  "/",
  ...NICHE_PAGES.map((p) => `/ugc/${p.slug}`),
  "/kvkk",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : path === "/kvkk" ? "yearly" : "monthly",
    priority: path === "/" ? 1 : path === "/kvkk" ? 0.3 : 0.8,
  }));
}
