import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getContent, saveSection } from "@/lib/content";
import { hasDatabase } from "@/lib/db";
import { insightDate, safeInsightUrl } from "@/lib/insights";
import { isProjectUrl, projectGroups } from "@/lib/projects";
import { businessAddressMaxLength } from "@/lib/site";
import { EDITABLE_SECTIONS, type EditableSection } from "@/lib/types";

// Middleware already checks the session for every /api/admin/* request.

export async function GET() {
  const content = await getContent();
  return NextResponse.json({
    content,
    database: hasDatabase(),
    uploads: Boolean(
      process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET,
    ),
  }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function PUT(req: Request) {
  if (!hasDatabase()) {
    return NextResponse.json(
      { error: "No database connected. Add MONGODB_URI to your environment variables to save changes." },
      { status: 503 },
    );
  }

  const body = (await req.json().catch(() => null)) as { section?: string; value?: unknown } | null;
  const section = body?.section as EditableSection | undefined;
  if (!section || !EDITABLE_SECTIONS.includes(section)) {
    return NextResponse.json({ error: "Unknown section." }, { status: 400 });
  }

  const error = validate(section, body?.value);
  if (error) return NextResponse.json({ error }, { status: 400 });

  if (JSON.stringify(body?.value).length > 200_000) {
    return NextResponse.json({ error: "That's too much content to save at once." }, { status: 413 });
  }

  await saveSection(section, body!.value);
  revalidatePath("/", "layout");
  if (section === "insights") revalidatePath("/sitemap.xml");
  return NextResponse.json({ ok: true });
}

function validate(section: EditableSection, value: unknown): string | null {
  if (section === "profile") {
    if (!value || typeof value !== "object" || Array.isArray(value)) return "Profile must be an object.";
    const p = value as Record<string, unknown>;
    if (typeof p.name !== "string" || !p.name.trim()) return "Name is required.";
    const address = p.businessAddress;
    if (address !== undefined && (typeof address !== "string" || address.length > businessAddressMaxLength || /[\r\n]/.test(address))) {
      return `Enter the registered business address on one line, up to ${businessAddressMaxLength} characters.`;
    }
    if (p.photo !== undefined && (typeof p.photo !== "string" || (p.photo && !isProjectUrl(p.photo)))) return "Photo must be an https:// link or a /brand/... path.";
    for (const key of ["availabilityText","collaborationTitle","collaborationText"]) {
      if (p[key] !== undefined && (typeof p[key] !== "string" || (p[key] as string).length > 1000)) return "Invalid homepage text.";
    }
    for (const [key, limit] of [["featuredProjectIds",3],["technologyLabels",20]] as const) {
      const list = p[key];
      if (list !== undefined && (!Array.isArray(list) || list.length > limit || list.some(v=>typeof v !== "string" || v.length > 100))) return "Invalid homepage list.";
    }
    if (p.sectionImages !== undefined) {
      if (!p.sectionImages || typeof p.sectionImages !== "object" || Array.isArray(p.sectionImages)) return "Invalid section images.";
      for (const [key, url] of Object.entries(p.sectionImages)) {
        if (!["projects","services","about","creative","contact","cybersecurity"].includes(key) || typeof url !== "string" || (url && !isProjectUrl(url))) return "Invalid section image URL.";
      }
    }
    if (p.cvLinks !== undefined) {
      if (!p.cvLinks || typeof p.cvLinks !== "object" || Array.isArray(p.cvLinks)) return "Invalid CV links.";
      for (const [key,v] of Object.entries(p.cvLinks)) if (!["general","software","design"].includes(key) || typeof v !== "string" || (v && !isProjectUrl(v))) return "Invalid CV URL.";
    }
    const socials = (p.socials ?? {}) as Record<string, unknown>;
    for (const [k, v] of Object.entries(socials)) {
      if (v !== undefined && (typeof v !== "string" || (v && (!/^https:\/\//i.test(v) || !isProjectUrl(v))))) return `The ${k} link must be a valid HTTPS URL.`;
    }
    return null;
  }
  if (!Array.isArray(value)) return "Expected a list.";
  if (section === "insights") {
    const ids = new Set<string>();
    for (const a of value) {
      if (!a || typeof a !== "object" || Array.isArray(a)) return "Invalid article.";
      if (typeof a.id !== "string" || !/^[a-z0-9-]{1,80}$/.test(a.id) || ids.has(a.id)) return "Article IDs must be unique.";
      ids.add(a.id);
      for (const key of ["title","category","summary","body","image","date"]) if (typeof a[key] !== "string") return "Invalid article field.";
      if (!a.title.trim() || typeof a.published !== "boolean" || !insightDate(a.date)) return "Enter a title and a valid publication date.";
      if (a.published && (!a.summary.trim() || !a.body.trim())) return "Published articles need a summary and body.";
      if (a.format !== undefined && a.format !== "plain" && a.format !== "markdown") return "Choose plain text or Markdown.";
      if (a.image && !safeInsightUrl(a.image)) return "Cover images need an HTTPS URL or a local path.";
      if (a.imageAlt !== undefined && (typeof a.imageAlt !== "string" || a.imageAlt.length > 250)) return "Use up to 250 characters for cover image alt text.";
    }
    return null;
  }
  for (const item of value) {
    if (!item || typeof item !== "object") return "Every item must be an object.";
    const it = item as Record<string, unknown>;
    if (typeof it.title !== "string" || !it.title.trim()) return "Every item needs a title.";
    if (section === "projects") {
      if (it.group !== undefined && !projectGroups.some(group => group.id === it.group)) return "Choose a valid portfolio group.";
      for (const [field, limit] of [["status", 80], ["problem", 1600], ["contribution", 1600]] as const) {
        const fieldValue = it[field];
        if (fieldValue !== undefined && (typeof fieldValue !== "string" || fieldValue.length > limit)) {
          return `"${it.title}" has an invalid ${field}.`;
        }
      }
      for (const field of ["demoUrl", "repositoryUrl", "videoUrl", "packageUrl"]) {
        const href = it[field];
        if (href !== undefined && (typeof href !== "string" || (href !== "" && !isProjectUrl(href)))) {
          return `"${it.title}" has an invalid project link. Use an https:// link or a local path.`;
        }
      }
    }
    for (const key of ["image", "url"] as const) {
      const href = it[key];
      if (href !== undefined && (typeof href !== "string" || (href && !isProjectUrl(href)))) {
        return `"${it.title}" has an invalid ${key}. Use https:// links or /work/... paths.`;
      }
    }
    if (it.images !== undefined && (!Array.isArray(it.images) || it.images.some((u) => typeof u !== "string" || !isProjectUrl(u)))) {
      return `"${it.title}" has an invalid image link.`;
    }
  }
  return null;
}
