export const projectGroups = [
  { id: "client-work", title: "Client websites and business applications", label: "Client & business" },
  { id: "security-products", title: "Cybersecurity and AI security products", label: "Security products" },
  { id: "independent-work", title: "Independent and experimental projects", label: "Independent projects" },
] as const;

export type ProjectGroup = typeof projectGroups[number]["id"];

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
