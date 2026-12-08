import type { MetadataRoute } from "next";
import { fetchSupabasePosts } from "@/lib/supabase-api";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://susidavies.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/private-sessions`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/coaching-mentoring`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/online-courses`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/workshops`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/retreats`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/yoga-dynamics-app`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/book`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact-us`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/yoga-disclaimer`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/impressum`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  try {
    const posts = await fetchSupabasePosts();
    if (Array.isArray(posts)) {
      const blogEntries: MetadataRoute.Sitemap = posts
        .filter((p: any) => p?.slug && (p.status === "published" || !p.status))
        .map((p: any) => ({
          url: `${baseUrl}/blog/${p.slug}`,
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.7,
        }));
      return [...staticRoutes, ...blogEntries];
    }
  } catch {
    // Fallback to static routes if database is temporarily unavailable at build time
  }

  return staticRoutes;
}
