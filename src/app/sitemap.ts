import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/constants";
import { communes } from "@/lib/data/communes";
import { serviceLinks } from "@/lib/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths = ["/", "/mentions-legales"];
  const servicePaths = serviceLinks.map((item) => `/${item.slug}`);
  const communePaths = communes.map((commune) => `/taxi-${commune.slug}`);

  const allPaths = [...staticPaths, ...servicePaths, ...communePaths];

  return allPaths.map((path) => ({
    url: `${BUSINESS.domain}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : servicePaths.includes(path) ? 0.9 : 0.7,
  }));
}
