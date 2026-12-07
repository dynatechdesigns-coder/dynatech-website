import {NextRequest,NextResponse} from "next/server";
import {getDb} from "@/lib/db";
import {SESSION_COOKIE,verifySession} from "@/lib/auth";
import type {AnalyticsReport} from "@/lib/analytics";
export const runtime="nodejs";export const dynamic="force-dynamic";
export async function GET(req:NextRequest){
 let ok=false;try{ok=await verifySession(req.cookies.get(SESSION_COOKIE)?.value);}catch{}
 if(!ok)return NextResponse.json({error:"Not signed in"},{status:401});
 const q=req.nextUrl.searchParams;const today=new Date().toISOString().slice(0,10);
 const valid=(v:string|null):v is string=>!!v&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
 const start=q.get("start"),end=q.get("end");
 const custom=valid(start)&&valid(end)&&start<=end&&end<=today&&Date.parse(end)-Date.parse(start)<30*86400000&&Date.parse(today)-Date.parse(start)<30*86400000;
 const days=custom?Math.round((Date.parse(end!)-Date.parse(start!))/86400000)+1:q.get("days")==="1"?1:q.get("days")==="7"?7:30;
 const last=custom?Date.parse(end!):Date.parse(today);
 const dates=Array.from({length:days},(_,i)=>new Date(last-(days-1-i)*86400000).toISOString().slice(0,10));
 const db=await getDb();const rows=await db.collection("analytics_daily").find({day:{$gte:dates[0],$lte:dates[dates.length-1]}}).limit(100000).toArray();
 const visitors=db.collection("analytics_visitors");
 const visitorRows=await visitors.find({day:{$gte:new Date(Date.parse(dates[0])-30*86400000).toISOString().slice(0,10),$lte:today}},{projection:{visitor:1,day:1}}).toArray();
 const selected=visitorRows.filter(r=>r.day>=dates[0]&&r.day<=dates[dates.length-1]);const unique=new Set(selected.map(r=>r.visitor));const previous=new Set(visitorRows.filter(r=>r.day<dates[0]).map(r=>r.visitor));const returning=[...unique].filter(v=>previous.has(v)).length;
 const todayCount=new Set(visitorRows.filter(r=>r.day===today).map(r=>r.visitor)).size;
 const sum=(field:"views"|"visits")=>rows.reduce((n,r)=>n+Number(r[field]||0),0);
 function group(field:string){const m=new Map<string,number>();for(const r of rows){const label=String(r[field]||"Unknown");m.set(label,(m.get(label)||0)+Number(r.views||0));}return [...m].map(([label,count])=>({label,count})).sort((a,b)=>b.count-a.count).slice(0,15);}
 const report:AnalyticsReport={days,unique:unique.size,today:todayCount,newVisitors:unique.size-returning,returning,views:sum("views"),visits:sum("visits"),daily:dates.map(day=>({day,unique:new Set(selected.filter(r=>r.day===day).map(r=>r.visitor)).size,views:rows.filter(r=>r.day===day).reduce((n,r)=>n+Number(r.views||0),0),visits:rows.filter(r=>r.day===day).reduce((n,r)=>n+Number(r.visits||0),0)})),pages:group("page"),sources:group("source"),countries:group("country"),devices:group("device")};
 return NextResponse.json(report,{headers:{"Cache-Control":"no-store"}});
}
