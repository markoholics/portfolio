import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/data";
import { blogPosts } from "@/lib/blog";
import { founderFocusInterviews } from "@/content/founder-focus";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/work`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/fit-check`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/happy-hour`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/gtm-index`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
    // Signal Noir redesign additions (brief section 8 names the first two
    // explicitly; Founder Focus is added for the same reason).
    { url: `${SITE_URL}/micro-packages`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/dashboard-demo`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/founder-focus`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/founder-focus/apply`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = caseStudies.map((cs) => ({
    url: `${SITE_URL}/work/${cs.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
    lastModified: post.dateModified,
  }));

  const founderFocusRoutes: MetadataRoute.Sitemap = founderFocusInterviews
    .filter((i) => !i.fictional)
    .map((i) => ({
      url: `${SITE_URL}/founder-focus/${i.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      lastModified: i.publishedDate,
    }));

  return [...staticRoutes, ...caseStudyRoutes, ...blogRoutes, ...founderFocusRoutes];
}
