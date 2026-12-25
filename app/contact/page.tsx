import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import HomePage from "../components/HomePage";

const url = "https://dynatechlabs.dev/contact";
export const revalidate = 60;
export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Nathaniel Daniel and Dynatech Labs for opportunities, projects and collaboration.",
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: "Contact | Dynatech Labs", description: "Contact Nathaniel Daniel and Dynatech Labs for opportunities, projects and collaboration.", images: ["/brand/og.png"] },
  twitter: { card: "summary_large_image", title: "Contact | Dynatech Labs", description: "Contact Nathaniel Daniel and Dynatech Labs for opportunities, projects and collaboration.", images: ["/brand/og.png"] },
};
export default async function Page() {
  return <HomePage content={await getContent()} view="contact" />;
}
