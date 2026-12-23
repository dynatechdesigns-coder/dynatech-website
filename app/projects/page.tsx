import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import HomePage from "../components/HomePage";
import { PortfolioLanding } from "../components/ProjectPortfolio";

const url = "https://dynatechlabs.dev/projects";
export const revalidate = 60;
export const metadata: Metadata = {
  title: "Software Projects",
  description: "Explore security-focused software, AI tools and client websites by Nathaniel Daniel.",
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: "Software Projects | Dynatech Labs", description: "Explore security-focused software, AI tools and client websites by Nathaniel Daniel.", images: ["/brand/og.png"] },
  twitter: { card: "summary_large_image", title: "Software Projects | Dynatech Labs", description: "Explore security-focused software, AI tools and client websites by Nathaniel Daniel.", images: ["/brand/og.png"] },
};
export default async function Page() {
  const content = await getContent();
  return <HomePage content={content} view="projects" portfolio={<PortfolioLanding projects={content.projects} />} />;
}
