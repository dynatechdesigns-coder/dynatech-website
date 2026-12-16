import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { legalPages, siteUrl } from "@/lib/site";
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { insights } = await getContent();
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/links`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/guardian`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...["projects", "creative", "services", "about", "contact", "cybersecurity", "insights"].map((path) => ({
      url: `${siteUrl}/${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...insights
      .filter((a) => a.published)
      .map((a) => ({ url: `${siteUrl}/insights/${a.id}`, lastModified: a.date })),
    ...Object.values(legalPages).map(({ href }) => ({ url: new URL(href, siteUrl).href })),
  ];
}