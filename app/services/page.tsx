import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import HomePage from "../components/HomePage";

const url = "https://dynatechlabs.dev/services";
const description = "Software engineering, application security and AI security services from Dynatech Labs — web development, security-aware engineering, UI/UX, brand design and photography. Indicative NGN and USD pricing shown for owner review; final quotes depend on scope.";
export const revalidate = 60;
export const metadata: Metadata = {
  title: "Services & Pricing",
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: "Services & Pricing | Dynatech Labs", description, images: ["/brand/og.png"] },
  twitter: { card: "summary_large_image", title: "Services & Pricing | Dynatech Labs", description, images: ["/brand/og.png"] },
};
export default async function Page() {
  return <HomePage content={await getContent()} view="services" />;
}
