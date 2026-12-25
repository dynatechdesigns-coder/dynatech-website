import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import HomePage from "../components/HomePage";

const url = "https://dynatechlabs.dev/about";
const description = "Nathaniel Daniel, founder of Dynatech Labs — software engineer focused on application security and AI security, with web development, cybersecurity and multidisciplinary design experience in Abuja, Nigeria.";
export const revalidate = 60;
export const metadata: Metadata = {
  title: "About Nathaniel Daniel",
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: "About Nathaniel Daniel | Dynatech Labs", description, images: ["/brand/og.png"] },
  twitter: { card: "summary_large_image", title: "About Nathaniel Daniel | Dynatech Labs", description, images: ["/brand/og.png"] },
};
export default async function Page() {
  return <HomePage content={await getContent()} view="about" />;
}
