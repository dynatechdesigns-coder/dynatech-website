import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import HomePage from "@/app/components/HomePage";
import { PortfolioDetail } from "@/app/components/ProjectPortfolio";
import { getContent } from "@/lib/content";
import { img } from "@/lib/image";
import { isPocketOga, isProjectUrl, projectPath } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export const revalidate = 60;
type Props = { params: Promise<{ id: string }> };
const load = cache(getContent);

function findProject(projects: Awaited<ReturnType<typeof load>>["projects"], id: string) {
  return projects.find(project => project.id === id) ?? (id === "pocketoga" ? projects.find(isPocketOga) : undefined);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { projects } = await load();
  const project = findProject(projects, id);
  if (!project) return { robots: { index: false, follow: false } };
  const url = siteUrl + projectPath(project.id);
  const { title, summary: description } = project;
  const cover = project.images[0];
  const images = [cover && isProjectUrl(cover) ? new URL(img(cover, 1200), siteUrl).href : "/brand/og.png"];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const content = await load();
  const project = findProject(content.projects, id);
  if (!project) notFound();
  if (project.id !== id) redirect(projectPath(project.id));
  return <HomePage content={content} view="projects" portfolio={<PortfolioDetail project={project} />} />;
}
