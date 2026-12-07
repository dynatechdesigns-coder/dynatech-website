import {NextRequest,NextResponse} from "next/server";
import {getDb,hasDatabase} from "@/lib/db";
import {SESSION_COOKIE,verifySession,rateLimit,clientIp} from "@/lib/auth";
import {createHmac} from "node:crypto";
import {pageBucket} from "@/lib/analytics";
let indexes:Promise<unknown>|undefined;
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function POST(req:NextRequest){
 const done=()=>new NextResponse(null,{status:204});
 if(!hasDatabase()||req.headers.get("origin")!==req.nextUrl.origin||req.headers.get("dnt")==="1"||req.headers.get("sec-gpc")==="1")return done();
 try{if(await verifySession(req.cookies.get(SESSION_COOKIE)?.value))return done();}catch{return done();}
 const ua=req.headers.get("user-agent")||"";if(!ua||/bot|crawler|spider|headless|preview/i.test(ua))return done();
 if(!rateLimit("analytics:"+clientIp(req),60,60000))return done();
 const b=await req.json().catch(()=>null);const page=pageBucket(b?.page);if(!page)return done();
 const source=["Direct / unknown","Internal","Search","LinkedIn","X","GitHub","Other referral"].includes(b?.source)?b.source:"Direct / unknown";
 const countryHeader=req.headers.get("x-vercel-ip-country")||"";const country=/^[A-Z]{2}$/.test(countryHeader)?countryHeader:"Unknown";
 const device=/ipad|tablet/i.test(ua)?"Tablet":/mobile|android|iphone/i.test(ua)?"Mobile":"Desktop / other";
 const day=new Date().toISOString().slice(0,10);
 // Aggregate page counts; separate short-lived pseudonymous browser-day records for deduplication.
 try{const db=await getDb();const key=[day,page,source,country,device].join("|");
 await db.collection<{_id:string;day:string;page:string;source:string;country:string;device:string;views:number;visits:number}>("analytics_daily").updateOne({_id:key},{$setOnInsert:{day,page,source,country,device},$inc:{views:1,visits:b?.first===true?1:0}},{upsert:true});
 const secret=process.env.SESSION_SECRET;
 if(secret&&typeof b?.visitorId==="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(b.visitorId)){
 const visitor=createHmac("sha256",secret).update("portfolio-analytics:"+b.visitorId).digest("hex");
 const col=db.collection<{_id:string;visitor:string;day:string;expiresAt:Date}>("analytics_visitors");
 indexes??=Promise.all([col.createIndex({expiresAt:1},{expireAfterSeconds:0}),col.createIndex({day:1})]).catch(e=>{indexes=undefined;throw e;});
 await indexes;
 await col.updateOne({_id:day+"|"+visitor},{$setOnInsert:{visitor,day,expiresAt:new Date(Date.now()+60*86400000)}},{upsert:true});
 }
 }catch{}
 return done();
}
