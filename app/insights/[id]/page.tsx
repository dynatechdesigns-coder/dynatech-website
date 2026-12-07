import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import HomePage from "../../components/HomePage";
export const dynamic="force-dynamic";
type Props={params:Promise<{id:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {id}=await params;const a=(await getContent()).insights.find(a=>a.published&&a.id===id);if(!a)return {robots:{index:false,follow:false}};return {title:a.title,description:a.summary,alternates:{canonical:"https://dynatech-website-eight.vercel.app/insights/"+a.id},openGraph:{type:"article",title:a.title,description:a.summary,publishedTime:a.date}};}
export default async function Page({params}:Props){const {id}=await params;const content=await getContent();const published=content.insights.filter(a=>a.published);if(!published.some(a=>a.id===id))notFound();return <HomePage content={{...content,insights:published}} view="insights" articleId={id}/>;}
