import { getDb, hasDatabase } from "./db";
import { seed } from "./seed";
import type { EditableSection, SiteContent } from "./types";

const DOC_ID = "site";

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
    if (profile.intro.startsWith("I'm Daniel, the creative mind and developer behind DynaTech Labs") ||
        profile.intro.startsWith("I'm Daniel, the designer and developer behind Dynatech Labs")) {
      profile.intro = seed.profile.intro;
    }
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
    const savedProjects = doc.projects ?? seed.projects;
    const featuredIds = new Set(["dynatech-guardian", "guardian-jira", "dealradar", "social-assistant", "jobpilot", "qnx-guardian"]);
    const featured = seed.projects.filter(p => featuredIds.has(p.id)).map(p => savedProjects.find(q => q.id === p.id) ?? p);
    const savedServices = doc.services ?? seed.services;
    const preferredServices = seed.services.slice(0, 3).map(s => savedServices.find(q => q.title === s.title) ?? s);
    // Normalize the former X handle in saved content without changing other profile fields.
    if (/^https?:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/dynatechdesign\/?$/i.test(profile.socials?.x ?? "")) {
      profile.socials = { ...profile.socials, x: seed.profile.socials.x };
    }
    return {
      profile,
      insights: doc.insights ?? [],
      projects: [...featured, ...savedProjects.filter(p => !featuredIds.has(p.id))],
      designs: doc.designs ?? seed.designs,
      photos: doc.photos ?? seed.photos,
      services: [...preferredServices, ...savedServices.filter(s => !preferredServices.some(p => p.title === s.title))],
    };
  } catch (err) {
    console.error("getContent: falling back to seed content", err);
    return seed;
  }
}

export async function saveSection(section: EditableSection, value: unknown): Promise<void> {
  const db = await getDb();
  await db
    .collection<ContentDoc>("content")
    .updateOne({ _id: DOC_ID }, { $set: { [section]: value, updatedAt: new Date() } }, { upsert: true });
}
