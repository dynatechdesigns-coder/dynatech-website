import type { Insight } from "./types";

export const insightsAuthor = "Nathaniel Daniel";

export function insightPath(id: string): string {
  return `/insights/${encodeURIComponent(id)}`;
}

export function publishedInsights(articles: Insight[]): Insight[] {
  return articles.filter(article => article.published === true);
}

export function insightDate(value: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return;
  const date = new Date(value);
  if (Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value) return date;
}

export function safeInsightUrl(value: string, allowFragment = false): string | undefined {
  const url = value.trim();
  if (!url || /[\s\x00-\x1f\x7f\\]/.test(url)) return;
  if (url.startsWith("/")) return url.startsWith("//") ? undefined : url;
  if (allowFragment && url.startsWith("#")) return url;
  if (!/^https:\/\//i.test(url) || !URL.canParse(url)) return;
  const { username, password } = new URL(url);
  if (!username && !password) return url;
}
