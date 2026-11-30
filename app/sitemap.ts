import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://dynatech-website-eight.vercel.app/",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
