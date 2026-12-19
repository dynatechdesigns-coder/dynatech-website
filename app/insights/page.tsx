import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import HomePage from "../components/HomePage";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Research & Insights",description:"Original research and notes on AI security, application security, software engineering and design by Nathaniel Daniel.",alternates:{canonical:"https://dynatechlabs.dev/insights"}};
export default async function Page(){const content=await getContent();return <HomePage content={{...content,insights:content.insights.filter(a=>a.published)}} view="insights"/>;}
