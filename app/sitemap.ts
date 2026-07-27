import type { MetadataRoute } from "next";
import { seo } from "@/src/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: seo.fallbackOrigin,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
