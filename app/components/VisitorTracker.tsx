"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import {pageBucket} from "@/lib/analytics";
export default function VisitorTracker(){
 const pathname=usePathname();
 useEffect(()=>{
 const page=pageBucket(pathname);if(!page||navigator.doNotTrack==="1"||(navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl)return;
 let first=true;
 let visitorId:string|undefined;
 // Random first-party browser ID rotates after 30 days; respects browser opt-outs above.
 try{const saved=JSON.parse(localStorage.getItem("dl_visitor_v1")||"null");if(saved&&typeof saved.id==="string"&&typeof saved.expires==="number"&&saved.expires>Date.now())visitorId=saved.id;else{visitorId=crypto.randomUUID();localStorage.setItem("dl_visitor_v1",JSON.stringify({id:visitorId,expires:Date.now()+30*86400000}));}}catch{visitorId=undefined;}
 try{const last=Number(sessionStorage.getItem("dl_visit_at")||0);first=Date.now()-last>30*60*1000;sessionStorage.setItem("dl_visit_at",String(Date.now()));}catch{}
 let source="Direct / unknown";
 try{if(document.referrer){const host=new URL(document.referrer).hostname;if(host===location.hostname)source="Internal";else if(/(^|\.)google\.[a-z.]+$/.test(host)||/(^|\.)bing\.com$/.test(host))source="Search";else if(/(^|\.)linkedin\.com$/.test(host))source="LinkedIn";else if(/(^|\.)(x\.com|twitter\.com|t\.co)$/.test(host))source="X";else if(/(^|\.)(github\.com)$/.test(host))source="GitHub";else source="Other referral";}}catch{}
 void fetch("/api/analytics/view",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({page,source,first,visitorId}),keepalive:true}).catch(()=>{});
 },[pathname]);
 return null;
}
