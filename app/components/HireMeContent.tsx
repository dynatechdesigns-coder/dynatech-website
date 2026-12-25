import Link from "next/link";
import { featuredCaseStudyIds, isPocketOga, projectPath } from "@/lib/projects";
import { businessEmail } from "@/lib/site";
import type { SiteContent } from "@/lib/types";
import { ArrowRight, ArrowUpRight, GitHub, LinkedIn, Mail } from "./Icons";
import PublicCvs from "./PublicCvs";

const deliverables = [
  { title: "Frontend development", text: "React and Next.js development, Figma-to-code implementation, responsive websites and reusable UI components." },
  { title: "Dashboards and integrations", text: "Custom dashboards and admin workflows, with API and database integration." },
  { title: "Maintenance and testing", text: "Bug fixes, browser and responsive testing, and updates to existing websites." },
  { title: "Security-conscious development", text: "Secure coding, dependency review and application security considerations as part of the build." },
];

export default function HireMeContent({ content }: { content: SiteContent }) {
  const { profile, projects } = content;
  const selected = featuredCaseStudyIds.flatMap(id => projects.filter(project => project.id === id));
  const pocketOga = projects.find(isPocketOga);
  if (pocketOga) selected.push(pocketOga);

  return (
    <section className="section hire-page">
      <div className="container">
        <div className="security-intro hire-intro">
          <h1>Hire <span className="thin">Nathaniel Daniel</span></h1>
          <p>I’m an independent software developer and founder of Dynatech Labs. I’m available for freelance contracts, agency collaborations and employment.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/contact#contact">Discuss an opportunity <ArrowRight /></Link>
            <a className="btn btn-ghost hire-email" href={`mailto:${businessEmail}`}><Mail /> {businessEmail}</a>
          </div>
        </div>

        <section className="security-block hire-block" aria-labelledby="hire-deliverables">
          <h2 className="section-title" id="hire-deliverables">What I can build</h2>
          <div className="security-grid">
            {deliverables.map(item => (
              <article className="security-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        {selected.length > 0 && (
          <section className="security-block hire-block" aria-labelledby="hire-work">
            <h2 className="section-title" id="hire-work">Selected work</h2>
            <div className="security-grid">
              {selected.map(project => (
                <article className="security-card hire-project" key={project.id}>
                  <h3>{project.title}</h3>
                  <p>{project.contribution || project.summary}</p>
                  <Link className="explore-action" href={projectPath(project.id)} aria-label={`View ${project.title} project`}>View project <ArrowUpRight /></Link>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="security-block hire-block" aria-labelledby="hire-profiles">
          <h2 className="section-title" id="hire-profiles">CVs and professional profiles</h2>
          <PublicCvs slots={["software", "general", "cybersecurity", "ai-security"]} />
          <div className="hire-links">
            {profile.socials.github && <a className="btn btn-ghost" href={profile.socials.github} target="_blank" rel="noopener noreferrer"><GitHub /> GitHub</a>}
            {profile.socials.linkedin && <a className="btn btn-ghost" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer"><LinkedIn /> LinkedIn</a>}
          </div>
        </section>
      </div>
    </section>
  );
}
