import { projectPath } from "@/lib/projects";
import type { SiteContent } from "@/lib/types";
import PublicCvs from "./PublicCvs";
import { img } from "@/lib/image";
import { ArrowUpRight, ArrowRight } from "./Icons";
const areas = [
["01","AI Security","Research and hands-on evaluation of language model and agent security, including prompt injection, trust boundaries and safe tool use."],
["02","Application Security","Threat modelling, secure coding, static analysis, dependency review and vulnerability management."],
["03","Embedded Security","Exploring security analysis for QNX and C/C++ software through dedicated static-analysis rules."],
["04","Security Operations & Automation","Python automation, Linux, incident response, network security and SIEM fundamentals."],
];
const work = [
{id:"dynatech-guardian",title:"Dynatech Guardian",status:"Software project",description:"An open-source security scanning web app, with a separate offline CLI for local scans and baseline verification."},
{id:"guardian-jira",title:"Guardian for Jira",status:"In development",description:"Exploring security findings and issue workflows using Atlassian Forge."},
{id:"qnx-guardian",title:"QNX Guardian",status:"In development",description:"Embedded C/C++ security checks, including shell execution and privileged I/O patterns."},
{id:"ai-security-lab",title:"Dynatech AI Security Lab",status:"Research & evaluation",description:"Controlled experiments in AI red teaming, indirect prompt injection and agent security evaluation. Private client materials are excluded."},
];
export default function CybersecurityContent({content}:{content:SiteContent}){
const credential=content.profile.certifications.find(c=>c.title==="Google Cybersecurity Professional Certificate");
return <section className="section"><div className="container">
<div className="security-intro reveal"><span className="eyebrow">Security by design</span><h1>Building secure software.<br/><span className="thin">Exploring intelligent security.</span></h1><p>I focus on AI security and application security, combining hands-on software development with security research and practical defensive tooling.</p><div className="hero-actions"><a className="btn btn-primary" href="#security-work">Explore security work <ArrowRight/></a><a className="btn btn-ghost" href="/contact">Collaborate <ArrowUpRight/></a></div></div>
<div className="security-grid">{areas.map(([n,title,description])=><article className="security-card reveal" key={n}><span className="eyebrow">{n} — Focus area</span><h3>{title}</h3><p>{description}</p></article>)}</div>
<div className="security-block" id="security-work"><span className="eyebrow">Projects & research</span><h2 className="section-title">Security <span className="thin">work</span></h2><div className="security-grid">{work.map(w=>{const p=content.projects.find(x=>x.id===w.id);return <article className="security-card reveal" key={w.id}>{p?.images[0]&&<img src={img(p.images[0],900)} alt={w.title+" screenshot"} loading="lazy"/>}<span className="eyebrow">{w.status}</span><h3>{w.title}</h3><p>{w.description}</p>{p&&<a className="explore-action" href={projectPath(p.id)}>View project <ArrowUpRight/></a>}</article>})}</div></div>
{credential&&<div className="security-block"><span className="eyebrow">Professional development</span><h2 className="section-title">Credentials</h2><div className="security-card security-credential reveal"><div><h3>{credential.title}</h3><p>{credential.issuer}{credential.year?" · "+credential.year:""}</p></div><a className="btn btn-ghost" href="https://www.credly.com/badges/df90510f-faf5-47bc-bebb-0ed3b15ac007" target="_blank" rel="noopener noreferrer">Verify credential <ArrowUpRight/></a></div></div>}
<PublicCvs security />
<div className="security-block collaboration-panel reveal"><div className="collaboration-copy"><span className="eyebrow">Open to opportunities</span><h2>Let&apos;s build more secure systems.</h2><p>Available for remote opportunities and global collaboration in software development, application security and AI security.</p><a className="btn btn-primary" href="/contact">Get in touch <ArrowRight/></a></div></div>
</div></section>;
}
