import type { MetadataRoute } from "next";
import { seo } from "@/src/config/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${seo.fallbackOrigin}/sitemap.xml`,
    host: seo.fallbackOrigin,
  };
}
