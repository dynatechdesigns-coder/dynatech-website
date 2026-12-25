import { getDb, hasDatabase } from "./db";
import { seed } from "./seed";
import { businessEmail } from "./site";
import { featuredCaseStudyIds, isPocketOga } from "./projects";
import type { EditableSection, Project, SiteContent } from "./types";

const DOC_ID = "site";
const previousHeroIntro = "I'm Nathaniel Daniel, founder of Dynatech labs. I build secure, intelligent digital solutions at the intersection of software engineering, AI security and application security, combining technical expertise with thoughtful design.";
const unverifiedStatLabels = new Set(["years designing", "live web apps", "built to work on phones"]);
const oldGuardianRepository = "https://github.com/dynatechdesigns-coder/threat-modeler";
const oldProjectSummaries: Partial<Record<string, string>> = {
  "toylad-concept": "A warm, mouth-watering website for a cake, pastry and events business in Abuja. Customers browse the work and request a quote; the owner runs the business from her own dashboard.",
  "rccg-glory-arena": "A simple, professional home online for a growing parish. Members and first-time visitors find service times, events and ways to connect, and the church team keeps it up to date themselves.",
  "dynatech-guardian": "A cybersecurity web application for threat modelling and security scanning of software projects.",
};
const legacyDefaultProjectIds = new Set(["dynatech-guardian", "guardian-jira", "dealradar", "social-assistant", "jobpilot", "qnx-guardian"]);

type ContentDoc = Partial<SiteContent> & { _id: string; updatedAt?: Date };

/** Content for the public site. Falls back to the starter content if the DB is missing or unreachable. */
export async function getContent(): Promise<SiteContent> {
  if (!hasDatabase()) return seed;
  try {
    const db = await getDb();
    const doc = await db.collection<ContentDoc>("content").findOne({ _id: DOC_ID });
    if (!doc) return seed;
    const profile = { ...seed.profile, ...(doc.profile ?? {}) };
    // Upgrade the legacy hero copy without overriding future custom admin edits.
    if (profile.headline.trim().toLowerCase() === "design that speaks. websites that work.") {
      profile.headline = seed.profile.headline;
    }
    if (profile.intro.trim().toLowerCase() === previousHeroIntro.toLowerCase() ||
        profile.intro.startsWith("I'm Daniel, the creative mind and developer behind DynaTech Labs") ||
        profile.intro.startsWith("I'm Daniel, the designer and developer behind Dynatech Labs")) {
      profile.intro = seed.profile.intro;
    }
    const savedEmail = profile.email?.trim().toLowerCase();
    if (!savedEmail || savedEmail === "dynatechdesigns@gmail.com") {
      profile.email = businessEmail;
    }
    if (profile.availabilityText?.trim().toLowerCase() === "available for remote work · worldwide") {
      profile.availabilityText = seed.profile.availabilityText;
    }
    profile.stats = profile.stats.filter(({ label }) => !unverifiedStatLabels.has(label.trim().toLowerCase()));
    if (profile.role === "Graphic Designer & Web Developer") {
      profile.role = seed.profile.role;
    }
    // Refresh legacy profile fields, preserving custom content and existing media.
    if (profile.bio.some(p => /currently training in cybersecurity|graphic designer and web developer based in Abuja|developing DynaTech Threat Modeler/i.test(p))) profile.bio = seed.profile.bio;
    profile.skills = [...new Set([...seed.profile.skills, ...profile.skills])];
    profile.certifications = profile.certifications.filter(c => !/^Google Cybersecurity (Professional )?Certificate$/i.test(c.title));
    profile.certifications.unshift(seed.profile.certifications.find(c => c.title === "Google Cybersecurity Professional Certificate")!);
    if (/linkedin\.com\/in\/(nathaniel-daniel-652307381|dynatechlabs5552)\/?$/i.test(profile.socials?.linkedin ?? "")) {
      profile.socials = { ...profile.socials, linkedin: seed.profile.socials.linkedin };
    }
    const mergedServices = (() => {
      const byTitle = new Map(seed.services.map(s => [s.title, s]));
      const source = doc.services ?? seed.services;
      return source.map(s => {
        const defaults = byTitle.get(s.title);
        if (!defaults?.pricing) return s;
        // Preserve custom text/items/unit/note, but fill missing pricing fields from approved defaults
        if (s.pricing?.fromNGN != null && s.pricing?.fromUSD != null) return s;
        return { ...s, pricing: { ...defaults.pricing, ...s.pricing } };
      });
    })();
    const savedServices = mergedServices;
    const preferredServices = seed.services.slice(0, 3).map(s => savedServices.find(q => q.title === s.title) ?? s);
    // Normalize the former X handle in saved content without changing other profile fields.
    if (/^https?:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/dynatechdesign\/?$/i.test(profile.socials?.x ?? "")) {
      profile.socials = { ...profile.socials, x: seed.profile.socials.x };
    }
    return {
      profile,
      insights: doc.insights ?? [],
      projects: resolveProjects(doc.projects ?? seed.projects),
      designs: doc.designs ?? seed.designs,
      photos: doc.photos ?? seed.photos,
      services: [...preferredServices, ...savedServices.filter(s => !preferredServices.some(p => p.title === s.title))],
    };
  } catch (err) {
    console.error("getContent: falling back to seed content", err);
    return seed;
  }
}

function resolveProjects(saved: Project[]): Project[] {
  const savedIds = new Set(saved.map(project => project.id));
  const missing = seed.projects.filter(project => legacyDefaultProjectIds.has(project.id) && !savedIds.has(project.id));
  const guardian = missing.find(project => project.id === "dynatech-guardian");
  const savedPocketOga = saved.find(isPocketOga);
  const savedProfitPocket = saved.find(project =>
    (project.id === "profitpocket" || project.id === "profitpocket-original") && project !== savedPocketOga);
  const pocketOga = seed.projects.find(project => project.id === "pocketoga")!;
  const profitPocket = seed.projects.find(project => project.id === "profitpocket")!;
  // A missing legacy Guardian card starts its group. Existing cards retain their saved order.
  const projects = [
    ...(guardian ? [guardian] : []),
    ...(!savedPocketOga && savedProfitPocket ? [pocketOga] : []),
    ...saved,
    ...missing.filter(project => project !== guardian),
    // Production previously stored PocketOga under "profitpocket". Keep that record's anchor.
    ...(savedPocketOga && !savedProfitPocket ? [{
      ...profitPocket,
      id: savedIds.has(profitPocket.id) ? "profitpocket-original" : profitPocket.id,
    }] : []),
  ];

  return projects.map(project => {
    if (isPocketOga(project)) {
      const legacyCopy = project.title === "Pocket Oga" || project.summary.startsWith("Pocket Oga is a smart business management application");
      return {
        ...pocketOga,
        ...project,
        title: pocketOga.title,
        ...(legacyCopy ? {
          category: pocketOga.category,
          summary: pocketOga.summary,
          features: pocketOga.features,
          stack: pocketOga.stack,
        } : {}),
      };
    }
    if (project.id === "profitpocket" || project.id === "profitpocket-original") {
      const earlierCopy = project.summary.startsWith("Bookkeeping for small traders who don't have an accounting background.");
      return { ...profitPocket, ...project, summary: earlierCopy ? profitPocket.summary : project.summary };
    }
    if (!legacyDefaultProjectIds.has(project.id) && !Object.hasOwn(oldProjectSummaries, project.id)) return project;

    const title = project.title.replace(/^DynaTech\b/, "Dynatech");
    const defaults = seed.projects.find(item => item.id === project.id);
    if (!defaults || !featuredCaseStudyIds.some(id => id === project.id)) return { ...project, title };

    const isGuardian = project.id === "dynatech-guardian";
    const outdatedSummary = project.summary === oldProjectSummaries[project.id];
    const outdatedRepository = isGuardian && project.url?.trim().replace(/\/$/, "") === oldGuardianRepository;
    return {
      ...defaults,
      ...project,
      title,
      summary: outdatedSummary ? defaults.summary : project.summary,
      features: isGuardian && outdatedSummary ? defaults.features : project.features,
      stack: isGuardian && outdatedSummary ? defaults.stack : project.stack,
      url: outdatedRepository ? defaults.url : project.url,
      repositoryUrl: project.repositoryUrl?.trim().replace(/\/$/, "") === oldGuardianRepository && isGuardian
        ? defaults.repositoryUrl
        : project.repositoryUrl ?? defaults.repositoryUrl,
      images: project.images.length ? project.images : defaults.images,
    };
  });
}

export async function saveSection(section: EditableSection, value: unknown): Promise<void> {
  const db = await getDb();
  await db
    .collection<ContentDoc>("content")
    .updateOne({ _id: DOC_ID }, { $set: { [section]: value, updatedAt: new Date() } }, { upsert: true });
}
