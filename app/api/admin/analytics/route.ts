import {NextRequest,NextResponse} from "next/server";
import {getDb} from "@/lib/db";
import {SESSION_COOKIE,verifySession} from "@/lib/auth";
import type {AnalyticsReport} from "@/lib/analytics";
export const runtime="nodejs";export const dynamic="force-dynamic";
export async function GET(req:NextRequest){
 let ok=false;try{ok=await verifySession(req.cookies.get(SESSION_COOKIE)?.value);}catch{}
 if(!ok)return NextResponse.json({error:"Not signed in"},{status:401});
 const days=req.nextUrl.searchParams.get("days")==="7"?7:30;
 const dates=Array.from({length:days},(_,i)=>new Date(Date.now()-(days-1-i)*86400000).toISOString().slice(0,10));
 const db=await getDb();const rows=await db.collection("analytics_daily").find({day:{$gte:dates[0],$lte:dates[dates.length-1]}}).limit(100000).toArray();
 const sum=(field:"views"|"visits")=>rows.reduce((n,r)=>n+Number(r[field]||0),0);
 function group(field:string){const m=new Map<string,number>();for(const r of rows){const label=String(r[field]||"Unknown");m.set(label,(m.get(label)||0)+Number(r.views||0));}return [...m].map(([label,count])=>({label,count})).sort((a,b)=>b.count-a.count).slice(0,15);}
 const report:AnalyticsReport={days,views:sum("views"),visits:sum("visits"),daily:dates.map(day=>({day,views:rows.filter(r=>r.day===day).reduce((n,r)=>n+Number(r.views||0),0),visits:rows.filter(r=>r.day===day).reduce((n,r)=>n+Number(r.visits||0),0)})),pages:group("page"),sources:group("source"),countries:group("country"),devices:group("device")};
 return NextResponse.json(report,{headers:{"Cache-Control":"no-store"}});
}
