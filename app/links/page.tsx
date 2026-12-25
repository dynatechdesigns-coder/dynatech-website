import Link from "next/link";
import type { Metadata } from "next";
import { businessEmail, guardianLinks } from "@/lib/site";
import styles from "./links.module.css";
import Nav from "../components/Nav";
import LegalLinks from "../components/LegalLinks";

const url = "https://dynatechlabs.dev/links";
const description = "Official links for Nathaniel Daniel, founder of Dynatech Labs and full-stack developer focused on AI and application security.";

export const metadata: Metadata = {
  title: "Nathaniel Daniel — Official Links",
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: "Nathaniel Daniel | Official Links", description, images: ["/brand/og.png"] },
  twitter: { card: "summary_large_image", site: "@dynatechlab", creator: "@dynatechlab", title: "Nathaniel Daniel | Official Links", description, images: ["/brand/og.png"] },
};

const groups = [
  { title: "Connect with me", links: [
    { label: "Personal LinkedIn", detail: "Professional updates & networking", href: "https://www.linkedin.com/in/danielnathaniel/", mark: "in" },
    { label: "Official portfolio", detail: "My work, background & services", href: "/", mark: "↗" },
    { label: "GitHub", detail: "Code & open-source projects", href: "https://github.com/dynatechdesigns-coder", mark: "GH" },
    { label: "Behance", detail: "Graphic design & UI/UX portfolio", href: "https://www.behance.net/nathanieldaniel3", mark: "Bē" },
    { label: "Devpost", detail: "Hackathons & project showcases", href: "https://devpost.com/dynatech-labs", mark: "DP" },
    { label: "Dynatech Labs", detail: "Company LinkedIn", href: "https://www.linkedin.com/company/dynatechlabs/", mark: "DL" },
    { label: "YouTube", detail: "Dynatech Labs project demonstrations & tutorials", href: "https://www.youtube.com/@dynatechlab", mark: "YT" },
    { label: "X / Twitter", detail: "@dynatechlab", href: "https://x.com/dynatechlab", mark: "X" },
  ] },
  { title: "Featured projects", links: [
    { label: "Dynatech Guardian", detail: "Open the security scanning web app", href: guardianLinks.website, mark: "DG" },
    { label: "Guardian on GitHub", detail: "Source code and documentation", href: guardianLinks.repository, mark: "GH" },
    { label: "Guardian CLI on npm", detail: "Offline security scanning and baseline verification", href: guardianLinks.cli, mark: "CLI" },
    { label: "DealRadar", detail: "AI offer discovery", href: "https://github.com/dynatechdesigns-coder/dealradar", mark: "DR" },
    { label: "Dynatech Social Assistant", detail: "Content & publishing automation", href: "https://social-assistant-git-main-dynatech-labs.vercel.app/", mark: "DS" },
  ] },
  { title: "Get in touch", links: [
    { label: "Email me", detail: "Work, research & collaboration", href: `mailto:${businessEmail}`, mark: "@" },
  ] },
];

export default function LinksPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": url + "#profile",
    url,
    mainEntity: { "@id": "https://dynatechlabs.dev/#person" },
  };
  return (
    <>
    <Nav />
    <main className={styles.page} style={{ paddingTop: 112 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={styles.shell}>
        <header className={styles.header}>
          <Link href="/" className={styles.brand}>Dynatech <span>Labs</span></Link>
          <img className={styles.avatar} src="/brand/daniel.webp" alt="Nathaniel Daniel" width={108} height={108} />
          <h1>Nathaniel Daniel</h1>
          <p className={styles.fullName}>Daniel Nathaniel Ayomide · Founder, Dynatech Labs</p>
          <p className={styles.bio}>Full-stack software developer focused on AI &amp; application security. Building secure, intelligent software.</p>
          <p className={styles.location}>Abuja, Nigeria</p>
        </header>
        {groups.map(group => (
          <section key={group.title} className={styles.group}>
            <h2>{group.title}</h2>
            <ul className={styles.list}>
              {group.links.map(link => (
                <li key={link.href}>
                  <a className={styles.link} href={link.href}>
                    <span className={styles.mark} aria-hidden="true">{link.mark}</span>
                    <span className={styles.copy}><strong>{link.label}</strong><small>{link.detail}</small></span>
                    <span className={styles.arrow} aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <footer className={styles.footer}>
          <Link href="/">Dynatech Labs · Official website</Link><br />Design it. Build it. Make it secure.
          <LegalLinks />
        </footer>
      </div>
    </main>
    </>
  );
}
