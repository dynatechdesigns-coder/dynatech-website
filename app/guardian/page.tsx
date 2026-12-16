import type { Metadata } from "next";

const siteUrl = "https://dynatech-website-eight.vercel.app";
const guardianShareUrl = `${siteUrl}/guardian`;
const ogImageUrl = `${siteUrl}/brand/guardian-og.png`;
const destination = "https://dynatechguardian.vercel.app/";

const title = "Dynatech Guardian — Unified Cybersecurity Platform";
const description =
  "Identify security risks, understand vulnerabilities and verify your fixes.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { absolute: title },
  description,
  openGraph: {
    type: "website",
    url: guardianShareUrl,
    siteName: "DynaTech Labs",
    title,
    description,
    locale: "en_US",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Dynatech Guardian — Build securely. Verify confidently.",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Dynatechdesign",
    creator: "@Dynatechdesign",
    title,
    description,
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: guardianShareUrl,
  },
};

export default function GuardianSharePage() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(destination)});`,
        }}
      />
      <main className="guardian-redirect">
        <h1>Dynatech Guardian</h1>
        <p>{description}</p>
        <p>
          <a href={destination}>Open Dynatech Guardian</a>
        </p>
      </main>
    </>
  );
}