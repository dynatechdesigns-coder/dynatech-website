import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { publishedInsights } from "@/lib/insights";
import { siteUrl } from "@/lib/site";
import HomePage from "../components/HomePage";

export const dynamic = "force-dynamic";

const url = `${siteUrl}/insights`;
const title = "Research & Insights";
const description = "Technical notes by Nathaniel Daniel on software engineering, application security and AI security.";
const images = [`${siteUrl}/brand/og.png`];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default async function Page() {
  const content = await getContent();
  return <HomePage content={{ ...content, insights: publishedInsights(content.insights) }} view="insights" />;
}
