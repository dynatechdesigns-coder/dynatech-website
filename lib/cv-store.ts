import {Binary} from "mongodb";
import {getDb} from "./db";
import {CV_SLOTS,type CvId,type CvInfo} from "./cv";
type CvDoc={_id:CvId;published:boolean;source:"pdf"|"link";url?:string;size?:number;updatedAt:string;data?:Binary};
export async function cvCollection(){return (await getDb()).collection<CvDoc>("portfolio_cvs");}
export async function listCvs(publicOnly=false):Promise<CvInfo[]>{
 const docs=await (await cvCollection()).find(publicOnly?{published:true}:{},{projection:{data:0}}).toArray();
 return CV_SLOTS.flatMap(s=>{const d=docs.find(x=>x._id===s.id);return d?[{id:d._id,published:d.published,source:d.source,size:d.size,updatedAt:d.updatedAt,...(!publicOnly&&d.url?{url:d.url}:{})}]:[];});
}
