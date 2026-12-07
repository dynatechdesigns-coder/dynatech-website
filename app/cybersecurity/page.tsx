import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import HomePage from "../components/HomePage";
const url = "https://dynatech-website-eight.vercel.app/cybersecurity";
const description = "Explore Nathaniel Daniel's application security projects, AI security research, threat modelling and embedded software security work at DynaTech Labs.";
export const revalidate = 60;
export const metadata: Metadata = { title: "Cybersecurity & AI Security", description, alternates:{canonical:url}, openGraph:{type:"website",url,title:"Cybersecurity & AI Security | DynaTech Labs",description,images:["/brand/og.png"]},twitter:{card:"summary_large_image",title:"Cybersecurity & AI Security | DynaTech Labs",description,images:["/brand/og.png"]} };
export default async function Page(){return <HomePage content={await getContent()} view="cybersecurity"/>;}
