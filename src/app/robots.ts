import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { IS_PREVIEW } from "@/lib/preview";

export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
