import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import HomePage from "../components/HomePage";

const url = `${siteUrl}/hire-me`;
const title = "Hire Nathaniel Daniel";
const description = "Independent software developer and founder of Dynatech Labs, available for freelance contracts, agency collaborations and employment.";
const images = ["/brand/og.png"];

export const revalidate = 60;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default async function Page() {
  return <HomePage content={await getContent()} view="hire-me" />;
}
