import {listCvs} from "@/lib/cv-store";
import {CV_SLOTS} from "@/lib/cv";
export default async function PublicCvs({security=false}:{security?:boolean}){
 const items=await listCvs(true).catch(()=>[]);
 const slots=CV_SLOTS.filter(s=>items.some(a=>a.id===s.id)&&(!security||s.id==="cybersecurity"||s.id==="ai-security"));
 if(!slots.length)return null;
 return <div className="about-block"><h4>Professional CVs</h4><div className="public-cv-list">{slots.map(s=>{const item=items.find(a=>a.id===s.id);return <article className="public-cv-card" key={s.id}><div><strong>{s.label}</strong><span>{item?.source==="link"?"External document":"PDF document"}</span></div><div className="public-cv-actions"><a className="btn btn-primary" href={"/api/cvs/"+s.id} target="_blank" rel="noopener noreferrer">View ↗</a><a className="btn btn-ghost" href={"/api/cvs/"+s.id+"?download=1"} target="_blank" rel="noopener noreferrer">{item?.source==="link"?"Open link":"Download ↓"}</a></div></article>})}</div></div>;
}
