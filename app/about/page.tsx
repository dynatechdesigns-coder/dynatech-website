import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import HomePage from "../components/HomePage";

const url = "https://dynatechlabs.dev/about";
export const revalidate = 60;
export const metadata: Metadata = {
  title: "About Nathaniel Daniel",
  description: "Professional background, skills, education and credentials of Nathaniel Daniel, founder of Dynatech Labs.",
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: "About Nathaniel Daniel | Dynatech Labs", description: "Professional background, skills, education and credentials of Nathaniel Daniel, founder of Dynatech Labs.", images: ["/brand/og.png"] },
  twitter: { card: "summary_large_image", title: "About Nathaniel Daniel | Dynatech Labs", description: "Professional background, skills, education and credentials of Nathaniel Daniel, founder of Dynatech Labs.", images: ["/brand/og.png"] },
};
export default async function Page() {
  return <HomePage content={await getContent()} view="about" />;
}
