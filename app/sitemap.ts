import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://dynatech-website-eight.vercel.app/",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://dynatech-website-eight.vercel.app/links",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...["projects", "creative", "services", "about", "contact", "cybersecurity"].map((path) => ({
      url: `https://dynatech-website-eight.vercel.app/${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
