import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "@/app/components/HomePage";
import { PortfolioCategory } from "@/app/components/ProjectPortfolio";
import { getContent } from "@/lib/content";
import { categoryPath, projectGroups } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export const revalidate = 60;
type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const group = projectGroups.find(item => item.slug === category);
  if (!group) return { robots: { index: false, follow: false } };
  const url = siteUrl + categoryPath(group.slug);
  const { title, description } = group;
  const images = ["/brand/og.png"];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Page({ params }: Props) {
  const { category } = await params;
  const group = projectGroups.find(item => item.slug === category);
  if (!group) notFound();
  const content = await getContent();
  return <HomePage content={content} view="projects" portfolio={<PortfolioCategory group={group} projects={content.projects} />} />;
}
