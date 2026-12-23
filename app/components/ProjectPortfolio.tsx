import Image from "next/image";
import { img } from "@/lib/image";
import { getProjectGroup, isPocketOga, isProjectUrl, projectGroups } from "@/lib/projects";
import type { Project } from "@/lib/types";
import Gallery from "./Gallery";
import { ArrowUpRight } from "./Icons";

export default function ProjectPortfolio({ projects }: { projects: Project[] }) {
  const groups = projectGroups
    .map(group => ({ ...group, projects: projects.filter(project => getProjectGroup(project) === group.id) }))
    .filter(group => group.projects.length > 0);
  const legacyPocketOgaId = projects.some(project => project.id === "pocketoga")
    ? undefined
    : projects.find(isPocketOga)?.id;

  return (
    <section className="section portfolio-section" id="work">
      <div className="container">
        <div className="section-head">
          <h1 className="section-title">Software <span className="thin">projects</span></h1>
          <p className="section-lead">Client websites, business applications and security tools I’ve built.</p>
        </div>
        {groups.length > 0 && (
          <nav className="portfolio-jump" aria-label="Project groups">
            {groups.map(group => <a key={group.id} className="btn btn-ghost btn-sm" href={`#${group.id}`}>{group.label}</a>)}
          </nav>
        )}
        {groups.map(group => (
          <section className="portfolio-group" key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
            <h2 id={`${group.id}-title`}>{group.title}</h2>
            <div className="projects">
              {group.projects.map(project => (
                <ProjectCard key={project.id} project={project} pocketOgaAlias={project.id === legacyPocketOgaId} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, pocketOgaAlias }: { project: Project; pocketOgaAlias: boolean }) {
  const [cover, ...screenshots] = project.images;
  const cliCover = cover === "/work/web/guardian-cli-demo.png";
  const links = projectLinks(project);

  return (
    <article className={`project${cover ? "" : " project--text"}`} id={`project-${project.id}`}>
      {pocketOgaAlias && (
        <span className="project-anchor" id="project-pocketoga" aria-hidden="true" />
      )}
      {cover && (
        <div className="project-media">
          <figure className="browser project-visual">
            <Image
              unoptimized
              src={img(cover, 1400)}
              alt={cliCover ? "Dynatech Guardian CLI terminal capture showing a baseline verification report" : `${project.title} application screenshot`}
              width={cliCover ? 1200 : 1400}
              height={cliCover ? 814 : 788}
            />
            {cliCover && <figcaption>Guardian CLI baseline verification</figcaption>}
          </figure>
          {screenshots.length > 0 && (
            <Gallery
              layout="thumbs"
              items={screenshots.map((src, index) => ({
                src: img(src, 500),
                full: img(src, 1800),
                title: `${project.title} — screen ${index + 2}`,
              }))}
            />
          )}
        </div>
      )}
      <div className="project-details">
        {project.status && <span className="project-status">{project.status}</span>}
        <h3>{project.title}</h3>
        {project.category && <p className="project-category">{project.category}</p>}
        {project.problem && <p className="project-summary"><strong>The problem</strong> {project.problem}</p>}
        <p className="project-summary">{project.problem && <strong>The solution </strong>}{project.summary}</p>
        {project.contribution && <p className="project-summary"><strong>My contribution</strong> {project.contribution}</p>}
        {project.features.length > 0 && (
          <ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        )}
        {project.stack.length > 0 && (
          <ul className="chips project-stack" aria-label={`${project.title} technologies`}>
            {project.stack.map(item => <li className="chip" key={item}>{item}</li>)}
          </ul>
        )}
        {links.length > 0 && (
          <div className="project-links" role="group" aria-label={`${project.title} links`}>
            {links.map(({ href, label }) => (
              <a key={href} className="btn btn-ghost btn-sm" href={href} target="_blank" rel="noopener noreferrer">
                {label} <ArrowUpRight />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function projectLinks(project: Project) {
  const guardian = project.id === "dynatech-guardian";
  const entries = [
    { href: project.demoUrl, label: guardian ? "Open web app" : "Visit demo" },
    { href: project.videoUrl, label: "Watch demo" },
    { href: project.repositoryUrl, label: "View repository" },
    { href: project.packageUrl, label: guardian ? "Offline CLI on npm" : "View package" },
  ];
  const legacy = project.url?.trim();
  if (legacy && !entries.some(entry => entry.href?.replace(/\/$/, "") === legacy.replace(/\/$/, ""))) {
    const repository = /^https:\/\/github\.com\//i.test(legacy);
    if (repository ? !project.repositoryUrl : !project.demoUrl) {
      entries.push({ href: legacy, label: repository ? "View repository" : "Visit project site" });
    }
  }
  return entries.flatMap(({ href, label }, index) => {
    if (!href || !isProjectUrl(href)) return [];
    return entries.findIndex(entry => entry.href === href) === index ? [{ href, label }] : [];
  });
}
