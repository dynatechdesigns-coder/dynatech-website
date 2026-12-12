import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import HomePage from "../components/HomePage";

const url = "https://dynatech-website-eight.vercel.app/services";
export const revalidate = 60;
export const metadata: Metadata = {
  title: "Services",
  description: "Software development, security-aware engineering and creative design from Dynatech labs.",
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: "Services | Dynatech labs", description: "Software development, security-aware engineering and creative design from Dynatech labs.", images: ["/brand/og.png"] },
  twitter: { card: "summary_large_image", title: "Services | Dynatech labs", description: "Software development, security-aware engineering and creative design from Dynatech labs.", images: ["/brand/og.png"] },
};
export default async function Page() {
  return <HomePage content={await getContent()} view="services" />;
}
