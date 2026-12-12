export const analyticsConsentCookie = "dl_analytics_consent";
export const analyticsVisitKey = "dl_visit_at";
export type AnalyticsPreference = "accepted" | "rejected";

export function readAnalyticsPreference(): AnalyticsPreference | null {
  const value = document.cookie.split("; ").find((part) => part.startsWith(`${analyticsConsentCookie}=`))
    ?.slice(analyticsConsentCookie.length + 1);
  return value === "accepted" || value === "rejected" ? value : null;
}

export function saveAnalyticsPreference(preference: AnalyticsPreference) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${analyticsConsentCookie}=${preference}; Path=/; Max-Age=15552000; SameSite=Lax${secure}`;
}

export function browserOptsOutOfAnalytics() {
  return navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function permitsAnalytics() {
  return readAnalyticsPreference() === "accepted" && !browserOptsOutOfAnalytics();
}
