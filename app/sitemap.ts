import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { insightDate, insightPath, publishedInsights } from "@/lib/insights";
import { categoryPath, projectGroups, projectPath } from "@/lib/projects";
import { legalPages, siteUrl } from "@/lib/site";
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { insights, projects } = await getContent();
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
    ...["projects", "creative", "services", "about", "contact", "cybersecurity", "insights", "hire-me"].map((path) => ({
      url: `${siteUrl}/${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...publishedInsights(insights)
      .map(article => ({ url: `${siteUrl}${insightPath(article.id)}`, lastModified: insightDate(article.date) })),
    ...projectGroups.map(group => ({ url: siteUrl + categoryPath(group.slug) })),
    ...projects.map(project => ({ url: siteUrl + projectPath(project.id) })),
    ...Object.values(legalPages).map(({ href }) => ({ url: new URL(href, siteUrl).href })),
  ];
}
