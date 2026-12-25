import type { ProjectGroup } from "./projects";

export type Profile = {
  name: string;
  role: string;
  location: string;
  businessAddress?: string;
  headline: string;
  intro: string;
  bio: string[];
  photo: string;
  sectionImages?: Partial<Record<"projects" | "services" | "about" | "creative" | "contact" | "cybersecurity", string>>;
  email: string;
  phone: string; // local format, e.g. 08053801610
  socials: { x?: string; linkedin?: string; github?: string; instagram?: string };
  available: boolean;
  availabilityText?: string;
  cvLinks?: { general?: string; software?: string; design?: string };
  featuredProjectIds?: string[];
  technologyLabels?: string[];
  collaborationTitle?: string;
  collaborationText?: string;
  stats: { value: string; label: string }[];
  skills: string[];
  certifications: { title: string; issuer: string; year?: string }[];
  education: { degree: string; school: string; year: string };
};

export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  features: string[];
  stack: string[];
  url: string;
  images: string[]; // first image is the cover
  group?: ProjectGroup;
  status?: string;
  problem?: string;
  contribution?: string;
  demoUrl?: string;
  videoUrl?: string;
  repositoryUrl?: string;
  packageUrl?: string;
};

export type Design = {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
};

export type Photo = {
  id: string;
  title: string;
  image: string;
};

export type ServicePricing = {
  /** Indicative starting price in NGN (e.g. 250000). Leave undefined for custom quote. */
  fromNGN?: number;
  /** Indicative starting price in USD. Leave undefined for custom quote or NGN-only pricing. */
  fromUSD?: number;
  /** Short unit/clarifier shown beside the price, e.g. "per project" or "per month". */
  unit?: string;
  /** Optional note shown under the price, e.g. "Custom quotation after scope review". */
  note?: string;
};

export type Service = {
  title: string;
  text: string;
  items: string[];
  pricing?: ServicePricing;
};

export type Insight = {
  id: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  image: string;
  published: boolean;
  date: string;
  format?: "plain" | "markdown";
  imageAlt?: string;
};
export type SiteContent = {
  insights: Insight[];
  profile: Profile;
  projects: Project[];
  designs: Design[];
  photos: Photo[];
  services: Service[];
};

export type EditableSection = "profile" | "projects" | "designs" | "photos" | "services" | "insights";
export const EDITABLE_SECTIONS: EditableSection[] = ["profile", "projects", "designs", "photos", "services", "insights"];

export type Message = {
  _id?: string;
  name: string;
  email: string;
  type?: string;
  message: string;
  createdAt: string;
  read: boolean;
  retentionHold?: boolean;
  retention?: { category: "enquiry" | "project"; closedOn: string; dueAt: string };
};
