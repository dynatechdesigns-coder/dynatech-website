import {listCvs} from "@/lib/cv-store";
import {CV_SLOTS} from "@/lib/cv";
export default async function PublicCvs({security=false}:{security?:boolean}){
 const items=await listCvs(true).catch(()=>[]);
 const slots=CV_SLOTS.filter(s=>items.some(a=>a.id===s.id)&&(!security||s.id==="cybersecurity"||s.id==="ai-security"));
 if(!slots.length)return null;
 return <div className="about-block"><h4>Professional CVs</h4><div className="chips">{slots.map(s=><a className="btn btn-ghost" key={s.id} href={"/api/cvs/"+s.id+"?download=1"}>{s.label} ↓</a>)}</div></div>;
}
