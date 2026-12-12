import Link from "next/link";
import { getContent } from "@/lib/content";
import BusinessContact from "../components/BusinessContact";
import LegalLinks from "../components/LegalLinks";
import { Wordmark } from "../components/Logo";

export const revalidate = 60;

export default async function LegalLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getContent();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="container legal-header">
        <Link href="/" aria-label="Dynatech labs home"><Wordmark /></Link>
      </header>
      <main id="main" className="container legal-content">
        {children}
        <section aria-labelledby="policy-contact">
          <h2 id="policy-contact">Contact Dynatech labs</h2>
          <BusinessContact profile={profile} />
        </section>
      </main>
      <footer className="footer">
        <div className="container"><LegalLinks /></div>
      </footer>
    </>
  );
}
