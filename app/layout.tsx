import type { Metadata, Viewport } from "next";
import { Inter, Oxanium } from "next/font/google";
import "./globals.css";
import AnalyticsConsent from "./components/AnalyticsConsent";

const display = Oxanium({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const siteUrl = "https://dynatechlabs.dev";

const description =
  "Official portfolio of Nathaniel Daniel (Daniel Nathaniel Ayomide), founder of Dynatech Labs, full-stack software developer, AI and application security builder, and multidisciplinary designer based in Nigeria.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Nathaniel Daniel | Founder of Dynatech Labs | AI & Application Security",
    template: "%s | Dynatech Labs",
  },

  description,

  applicationName: "Dynatech Labs",

  authors: [
    {
      name: "Daniel Nathaniel Ayomide",
      url: siteUrl,
    },
  ],

  creator: "Daniel Nathaniel Ayomide",
  publisher: "Dynatech Labs",

  keywords: [
    "Daniel Nathaniel Ayomide",
    "Dynatech Labs",
    "Dynatech Guardian",
    "DynaTech Threat Modeler",
    "Dynatech JobPilot",
    "DealRadar",
    "Full Stack Developer",
    "AI Security",
    "Application Security",
    "Cybersecurity",
    "Software Engineering",
    "Graphic Design",
    "UI UX Design",
    "Web Development Nigeria",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Dynatech Labs",
    title:
      "Nathaniel Daniel | Founder of Dynatech Labs",
    description,
    images: [
      {
        url: "/brand/og.png",
        width: 1200,
        height: 630,
        alt: "Daniel Nathaniel Ayomide - Dynatech Labs",
      },
    ],
    locale: "en_NG",
  },

  twitter: {
    card: "summary_large_image",
    site: "@dynatechlab",
    creator: "@dynatechlab",
    title: "Daniel Nathaniel Ayomide | Dynatech Labs",
    description,
    images: ["/brand/og.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Nathaniel Daniel", alternateName: "Daniel Nathaniel Ayomide",
      url: siteUrl,
      image: `${siteUrl}/brand/daniel.webp`,
      jobTitle: "Full-Stack Software Developer and AI Security Builder",

      description:
        "Founder of Dynatech Labs and multidisciplinary software developer focused on artificial intelligence, application security, cybersecurity and digital design.",

      sameAs: [
        "https://www.linkedin.com/in/danielnathaniel/",
        "https://github.com/dynatechdesigns-coder",
        "https://devpost.com/dynatech-labs",
        "https://www.behance.net/nathanieldaniel3",
        "https://x.com/dynatechlab",
      ],

      worksFor: {
        "@id": `${siteUrl}/#organization`,
      },

      knowsAbout: [
        "Software Development",
        "Artificial Intelligence",
        "AI Security",
        "Application Security",
        "Cybersecurity",
        "Full-Stack Development",
        "Graphic Design",
        "UI/UX Design",
      ],
    },

    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Dynatech Labs",
      url: siteUrl,

      sameAs: ["https://www.linkedin.com/company/dynatechlabs/", "https://www.youtube.com/@dynatechlab"],
      founder: {
        "@id": `${siteUrl}/#person`,
      },

      description:
        "Independent technology and creative studio focused on software engineering, artificial intelligence, cybersecurity and digital design.",
    },

    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Dynatech Labs",
      url: siteUrl,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en",
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#05070d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
        <AnalyticsConsent>
          {children}
        </AnalyticsConsent>
      </body>
    </html>
  );
}
