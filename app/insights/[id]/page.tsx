import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { img } from "@/lib/image";
import { insightDate, insightPath, insightsAuthor, publishedInsights, safeInsightUrl } from "@/lib/insights";
import { siteUrl } from "@/lib/site";
import HomePage from "../../components/HomePage";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

const getPublishedContent = cache(async () => {
  const content = await getContent();
  return { ...content, insights: publishedInsights(content.insights) };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { insights } = await getPublishedContent();
  const article = insights.find(item => item.id === id);
  if (!article) return { robots: { index: false, follow: false } };

  const { title, summary: description, category } = article;
  const url = new URL(insightPath(article.id), siteUrl).href;
  const cover = safeInsightUrl(article.image);
  const image = cover
    ? { url: new URL(img(cover, 1200), siteUrl).href, alt: article.imageAlt || title }
    : { url: `${siteUrl}/brand/og.png`, alt: "Dynatech Labs" };

  return {
    title,
    description,
    authors: [{ name: insightsAuthor, url: `${siteUrl}/about` }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      section: category || undefined,
      authors: [`${siteUrl}/about`],
      publishedTime: insightDate(article.date)?.toISOString(),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const content = await getPublishedContent();
  const article = content.insights.find(item => item.id === id);
  if (!article) notFound();
  return <HomePage content={content} view="insights" article={article} />;
}
