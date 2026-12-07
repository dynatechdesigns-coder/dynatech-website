import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import HomePage from "../components/HomePage";

const url = "https://dynatech-website-eight.vercel.app/creative";
export const revalidate = 60;
export const metadata: Metadata = {
  title: "Creative Portfolio",
  description: "Graphic design, visual identity and photography by Nathaniel Daniel.",
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: "Creative Portfolio | DynaTech Labs", description: "Graphic design, visual identity and photography by Nathaniel Daniel.", images: ["/brand/og.png"] },
  twitter: { card: "summary_large_image", title: "Creative Portfolio | DynaTech Labs", description: "Graphic design, visual identity and photography by Nathaniel Daniel.", images: ["/brand/og.png"] },
};
export default async function Page() {
  return <HomePage content={await getContent()} view="creative" />;
}
