import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/", "/api/"],
    },

    sitemap:
      "https://dynatech-website-eight.vercel.app/sitemap.xml",
  };
}
