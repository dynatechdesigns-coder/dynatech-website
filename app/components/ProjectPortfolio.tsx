import Image from "next/image";
import Link from "next/link";
import { img } from "@/lib/image";
import { categoryPath, getProjectGroup, isPocketOga, isProjectUrl, projectGroups, projectPath } from "@/lib/projects";
import type { Project } from "@/lib/types";
import Gallery from "./Gallery";
import { ArrowRight, ArrowUpRight } from "./Icons";
import LegacyProjectNavigation from "./LegacyProjectNavigation";

type Category = typeof projectGroups[number];

export function PortfolioLanding({ projects }: { projects: Project[] }) {
  const legacy = projects.map(project => ({
    id: `project-${project.id}`, title: project.title, href: projectPath(project.id),
  }));
  const pocketOga = projects.find(isPocketOga);
  if (pocketOga && !projects.some(project => project.id === "pocketoga")) {
    legacy.push({ id: "project-pocketoga", title: pocketOga.title, href: projectPath(pocketOga.id) });
  }
  const destinations = Object.fromEntries([
    ...legacy.map(({ id, href }) => [id, href]),
    ...projectGroups.map(group => [group.id, categoryPath(group.slug)]),
  ]);

  return (
    <section className="section portfolio-section" id="work">
      <div className="container">
        <h1 className="section-title">Software <span className="thin">projects</span></h1>
        <p className="portfolio-intro">Explore client work, security tools and independent projects.</p>
        <div className="portfolio-categories">
          {projectGroups.map(group => (
            <Link className="portfolio-category security-card" key={group.id} id={group.id} href={categoryPath(group.slug)}>
              <h2>{group.label}</h2>
              <p>{group.description}</p>
              <span className="explore-action">View projects <ArrowRight /></span>
            </Link>
          ))}
        </div>
        <LegacyProjectNavigation destinations={destinations} />
        <noscript>
          <ul>{legacy.map(item => <li key={item.id} id={item.id}><a href={item.href}>{item.title}</a></li>)}</ul>
        </noscript>
      </div>
    </section>
  );
}

function PortfolioNavigation({ group, detail = false }: { group: Category; detail?: boolean }) {
  return (
    <>
      <nav className="portfolio-crumbs" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/projects">All projects</Link></li>
          <li>{detail ? <Link href={categoryPath(group.slug)}>{group.label}</Link> : <span aria-current="page">{group.label}</span>}</li>
        </ol>
      </nav>
      <nav className="portfolio-jump" aria-label="Project categories">
        {projectGroups.map(item => (
          <Link key={item.id} className={`btn btn-sm ${item.id === group.id ? "btn-primary" : "btn-ghost"}`}
            href={categoryPath(item.slug)} aria-current={item.id === group.id && !detail ? "page" : undefined}>{item.label}</Link>
        ))}
      </nav>
    </>
  );
}

export function PortfolioCategory({ group, projects }: { group: Category; projects: Project[] }) {
  const entries = projects.filter(project => getProjectGroup(project) === group.id);
  return (
    <section className="section portfolio-section">
      <div className="container">
        <PortfolioNavigation group={group} />
        <h1 className="section-title portfolio-page-title">{group.label}</h1>
        <p className="portfolio-intro">{group.description}</p>
        {entries.length ? (
          <div className="portfolio-grid">
            {entries.map(project => (
              <article className="portfolio-card security-card" key={project.id}>
                {project.images[0] && (
                  <Image className="portfolio-cover" unoptimized src={img(project.images[0], 760)} alt={`${project.title} screenshot`} width={760} height={428} />
                )}
                <div className="portfolio-card-content">
                  {project.status && <p className="project-status">{project.status}</p>}
                  <h2>{project.title}</h2>
                  <p className="portfolio-card-summary">{project.summary}</p>
                  {project.stack.length > 0 && (
                    <ul className="chips project-stack" aria-label="Technologies">
                      {project.stack.map(item => <li className="chip" key={item}>{item}</li>)}
                    </ul>
                  )}
                  <Link className="btn btn-ghost btn-sm" href={projectPath(project.id)} aria-label={`View project: ${project.title}`}>
                    View project <ArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : <p className="portfolio-intro">No projects are listed in this category yet.</p>}
      </div>
    </section>
  );
}

export function PortfolioDetail({ project }: { project: Project }) {
  const group = projectGroups.find(item => item.id === getProjectGroup(project)) ?? projectGroups[2];
  return (
    <section className="section portfolio-section">
      <div className="container">
        <PortfolioNavigation group={group} detail />
        <header className="portfolio-detail">
          {project.status && <p className="project-status">{project.status}</p>}
          <h1 className="section-title">{project.title}</h1>
          {project.category && <p className="project-category">{project.category}</p>}
        </header>
        <ProjectCaseStudy project={project} />
      </div>
    </section>
  );
}

function ProjectCaseStudy({ project }: { project: Project }) {
  const [cover, ...screenshots] = project.images;
  const cliCover = cover === "/work/web/guardian-cli-demo.png";
  const links = projectLinks(project);

  return (
    <article className={`project${cover ? "" : " project--text"}`} id={`project-${project.id}`}>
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
