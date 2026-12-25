export const projectGroups = [
  { id: "client-work", slug: "client-business", title: "Client websites and business applications", label: "Client & business", description: "Business websites, custom dashboards and applications built around real workflows." },
  { id: "security-products", slug: "security", title: "Cybersecurity and AI security products", label: "Security products", description: "Tools for application security, threat modelling and defensive research." },
  { id: "independent-work", slug: "independent", title: "Independent and experimental projects", label: "Independent projects", description: "Independent builds, prototypes and experiments in software and automation." },
] as const;

export type ProjectGroup = typeof projectGroups[number]["id"];

export function categoryPath(slug: string) {
  return `/projects/${slug}`;
}

export function projectPath(id: string) {
  return `/projects/work/${encodeURIComponent(id)}`;
}

const legacyGroups: Partial<Record<string, ProjectGroup>> = {
  "toylad-concept": "client-work",
  "rccg-glory-arena": "client-work",
  profitpocket: "client-work",
  "profitpocket-original": "client-work",
  pocketoga: "client-work",
  "dynatech-guardian": "security-products",
  "dynatech-agentguard": "security-products",
  "qnx-guardian": "security-products",
  "guardian-jira": "security-products",
  "4jmwjian": "security-products",
  "threat-modeler": "security-products",
};

export function getProjectGroup(project: { id: string; group?: ProjectGroup }): ProjectGroup {
  return project.group ?? (Object.hasOwn(legacyGroups, project.id) ? legacyGroups[project.id] : undefined) ?? "independent-work";
}

export const featuredCaseStudyIds = ["toylad-concept", "rccg-glory-arena", "dynatech-guardian"] as const;

export function isPocketOga(project: { id: string; title: string; url: string }): boolean {
  return project.id === "pocketoga" || /^pocket\s*oga$/i.test(project.title.trim()) ||
    /^https:\/\/pocket-oga\.onrender\.com\/?$/i.test(project.url);
}

export function isProjectUrl(value: string): boolean {
  if (/[\s\x00-\x1f\x7f\\]/.test(value)) return false;
  if (value.startsWith("/")) return !value.startsWith("//");
  if (!/^https:\/\//i.test(value) || !URL.canParse(value)) return false;
  const { username, password } = new URL(value);
  return !username && !password;
}
