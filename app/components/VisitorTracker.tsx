"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import {pageBucket} from "@/lib/analytics";
export default function VisitorTracker(){
 const pathname=usePathname();
 useEffect(()=>{
 const page=pageBucket(pathname);if(!page||navigator.doNotTrack==="1"||(navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl)return;
 let first=true;
 try{const last=Number(sessionStorage.getItem("dl_visit_at")||0);first=Date.now()-last>30*60*1000;sessionStorage.setItem("dl_visit_at",String(Date.now()));}catch{}
 let source="Direct / unknown";
 try{if(document.referrer){const host=new URL(document.referrer).hostname;if(host===location.hostname)source="Internal";else if(/(^|\.)google\.[a-z.]+$/.test(host)||/(^|\.)bing\.com$/.test(host))source="Search";else if(/(^|\.)linkedin\.com$/.test(host))source="LinkedIn";else if(/(^|\.)(x\.com|twitter\.com|t\.co)$/.test(host))source="X";else if(/(^|\.)(github\.com)$/.test(host))source="GitHub";else source="Other referral";}}catch{}
 void fetch("/api/analytics/view",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({page,source,first}),keepalive:true}).catch(()=>{});
 },[pathname]);
 return null;
}
