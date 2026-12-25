import {NextRequest,NextResponse} from "next/server";
import {revalidatePath} from "next/cache";
import {Binary} from "mongodb";
import {SESSION_COOKIE,verifySession} from "@/lib/auth";
import {cvCollection,listCvs} from "@/lib/cv-store";
import {isCvId,MAX_CV_BYTES} from "@/lib/cv";
export const runtime="nodejs";
export const dynamic="force-dynamic";
async function authorized(req:NextRequest){try{return await verifySession(req.cookies.get(SESSION_COOKIE)?.value);}catch{return false;}}
function reply(body:unknown,status=200){return NextResponse.json(body,{status,headers:{"Cache-Control":"no-store"}});}
function sameOrigin(req:NextRequest){const o=req.headers.get("origin");return !o||o===req.nextUrl.origin;}
function revalidateCvPages() {
  revalidatePath("/about");
  revalidatePath("/cybersecurity");
  revalidatePath("/hire-me");
}
export async function GET(req:NextRequest){if(!await authorized(req))return reply({error:"Not signed in"},401);return reply({items:await listCvs()});}
export async function POST(req:NextRequest){
 if(!await authorized(req)||!sameOrigin(req))return reply({error:"Unauthorized"},403);
 const form=await req.formData().catch(()=>null);const id=form?.get("id"),file=form?.get("file");
 if(!isCvId(id)||!(file instanceof File)||file.type!=="application/pdf"||file.size===0||file.size>MAX_CV_BYTES)return reply({error:"Choose a PDF up to 4 MB."},400);
 const data=Buffer.from(await file.arrayBuffer());if(data.subarray(0,5).toString()!=="%PDF-")return reply({error:"Invalid PDF signature."},400);
 await (await cvCollection()).replaceOne({_id:id},{published:false,source:"pdf",size:data.length,data:new Binary(data),updatedAt:new Date().toISOString()},{upsert:true});
 revalidateCvPages();
 return reply({items:await listCvs()});
}
export async function PATCH(req:NextRequest){
 if(!await authorized(req)||!sameOrigin(req))return reply({error:"Unauthorized"},403);
 const b=await req.json().catch(()=>null);if(!isCvId(b?.id))return reply({error:"Invalid CV slot"},400);
 const col=await cvCollection();
 if(typeof b.url==="string"){let u:URL;try{u=new URL(b.url);if(u.protocol!=="https:"||u.username||u.password||b.url.length>2048)throw Error();}catch{return reply({error:"Use a valid HTTPS link."},400);}
 await col.replaceOne({_id:b.id},{published:false,source:"link",url:u.href,updatedAt:new Date().toISOString()},{upsert:true});
 }else if(typeof b.published==="boolean"){const r=await col.updateOne({_id:b.id},{$set:{published:b.published,updatedAt:new Date().toISOString()}});if(!r.matchedCount)return reply({error:"Upload a CV first"},404);}else return reply({error:"Invalid request"},400);
 revalidateCvPages();
 return reply({items:await listCvs()});
}
export async function DELETE(req:NextRequest){
 if(!await authorized(req)||!sameOrigin(req))return reply({error:"Unauthorized"},403);
 const id=req.nextUrl.searchParams.get("id");if(!isCvId(id))return reply({error:"Invalid slot"},400);
 await (await cvCollection()).deleteOne({_id:id});revalidateCvPages();return reply({items:await listCvs()});
}
