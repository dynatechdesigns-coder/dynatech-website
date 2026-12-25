import {NextRequest,NextResponse} from "next/server";
import {cvCollection} from "@/lib/cv-store";
import {CV_SLOTS,isCvId} from "@/lib/cv";
import {SESSION_COOKIE,verifySession} from "@/lib/auth";
import {hasDatabase} from "@/lib/db";
import {isProjectUrl} from "@/lib/projects";
export const runtime="nodejs";export const dynamic="force-dynamic";
export async function GET(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;if(!isCvId(id))return new NextResponse(null,{status:404});
 let admin=false;try{admin=Boolean(await verifySession(req.cookies.get(SESSION_COOKIE)?.value));}catch{}
 const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff","X-Robots-Tag":"noindex, noarchive"};
 if(!hasDatabase())return new NextResponse(null,{status:404,headers});
 const doc=await (await cvCollection()).findOne({_id:id,...(admin?{}:{published:true})});
 if(!doc)return new NextResponse(null,{status:404,headers});
 if(doc.source==="link"){
   if(!doc.url || !/^https:\/\//i.test(doc.url) || !isProjectUrl(doc.url))return new NextResponse(null,{status:404,headers});
   return NextResponse.redirect(doc.url,{status:302,headers});
 }
 if(!doc.data)return new NextResponse(null,{status:404,headers});
 const filename=CV_SLOTS.find(s=>s.id===id)!.filename;
 const disposition=req.nextUrl.searchParams.get("download")==="1"?"attachment":"inline";
 return new NextResponse(new Uint8Array(doc.data.value()),{headers:{...headers,"Content-Type":"application/pdf","Content-Disposition":disposition+'; filename="'+filename+'"',"Content-Security-Policy":"sandbox"}});
}
