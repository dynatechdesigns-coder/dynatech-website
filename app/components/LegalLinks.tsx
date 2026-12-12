import { legalPages } from "@/lib/site";
import { PrivacySettingsLink } from "./AnalyticsConsent";

export default function LegalLinks() {
  return (
    <nav aria-label="Legal policies">
      <ul className="legal-links">
        {Object.values(legalPages).map(({ href, title }) => (
          <li key={href}><a href={href}>{title}</a></li>
        ))}
        <li><PrivacySettingsLink /></li>
      </ul>
    </nav>
  );
}
