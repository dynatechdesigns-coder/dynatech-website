import type { Metadata } from "next";
import { businessName, legalPages } from "@/lib/site";
import { PrivacySettingsLink } from "../../components/AnalyticsConsent";

const { privacy } = legalPages;

export const metadata: Metadata = {
  title: privacy.title,
  description: "How Dynatech labs uses website and enquiry data, and how to exercise your Nigerian data protection rights.",
  alternates: { canonical: privacy.href },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <h1 className="section-title">{privacy.title}</h1>
      <p>
        {businessName}, a CAC-registered Nigerian sole proprietorship, is the data controller for the personal
        data described here. This notice covers visits to the Dynatech labs website, project enquiries and related
        payment or support correspondence.
      </p>

      <section>
        <h2>Information we use and why</h2>
        <ul>
          <li>
            <strong>Contact form.</strong> We collect your name, email address, selected service and message.
            We store submissions in MongoDB with the submission date and a read status so the business can
            review them through its private dashboard. We use the details to reply and take steps you request
            before entering a contract, or for our legitimate interest in responding to other enquiries.
            Your name, email address and message are required for the form. You can also email or call us.
          </li>
          <li>
            <strong>Email and WhatsApp.</strong> If you contact us directly, we receive the contact details and
            content you share through that channel. We use this information to respond, discuss or carry out
            the requested work under our contractual or pre-contractual relationship. We use it for our
            legitimate interest in addressing other enquiries and support issues. Email and WhatsApp
            providers also handle messages sent through their services.
          </li>
          <li>
            <strong>Technical information.</strong> Vercel hosts the website and may process technical request
            information, such as IP addresses, browser details and request logs, to deliver and troubleshoot
            the site. The contact form temporarily uses your IP address in server memory to limit repeated
            submissions within an hour. Site operation, security and spam prevention are our legitimate interests.
          </li>
          <li>
            <strong>Payments.</strong> This site has no checkout or payment fields. When you pay by bank
            transfer or follow an external payment link, the bank or payment provider collects and processes
            payment details under its own privacy notice. Dynatech labs may receive a payer name, payment
            date, amount, status or reference from the provider or from a receipt you share. We use those
            details to verify payments and reconcile invoices under the contract, meet legal recordkeeping
            obligations where applicable, and resolve payment discrepancies, refunds or disputes. We have a
            legitimate interest in investigating payment discrepancies. Keep card details and credentials
            out of the contact form and messages to us.
          </li>
        </ul>
      </section>

      <section id="analytics-and-cookies">
        <h2>Analytics, cookies and automated processing</h2>
        <p>
          The visitor counter runs only if you accept optional analytics. We use a
          first-party cookie to remember your choice for up to 180 days. The cookie stores your choice
          without a visitor identifier. You can change your choice or withdraw consent at any time through
          {" "}<PrivacySettingsLink />. We also honour Do Not Track and Global Privacy Control.
        </p>
        <p>
          We measure traffic to understand how people use the site. Our visitor counter records daily totals
          by page group, referral category, country and device category in MongoDB. The counter uses a
          timestamp stored for the browser tab session to estimate visits after 30 minutes of inactivity.
          It uses request headers to identify country and device category and temporarily uses the IP address
          to limit requests. The stored totals contain no visitor IDs, IP addresses, full referral URLs or
          raw browser identification strings.
        </p>
        <p>
          The private admin area uses a sign-in cookie that lasts up to eight hours. The contact form limits
          repeated submissions and screens for spam automatically. If your message cannot go through, use the
          contact details below. The form does not profile visitors or decide whether they can buy services.
        </p>
      </section>

      <section>
        <h2>Service providers and transfers</h2>
        <p>
          Vercel hosts the site. MongoDB Atlas stores contact form messages and aggregated
          visitor counts. Cloudinary can receive technical request data when your browser loads images hosted there.
          Gmail and WhatsApp handle correspondence sent through those channels. External portfolio
          and social sites handle your information under their own notices when you visit them. We may share
          information with authorities where the law requires it.
        </p>
        <p>
          Providers may process data outside Nigeria. A sample hosting request passed through London, UK, and
          ran in Washington, D.C., US. Our configured Atlas endpoint points to Paris, France, and Cloudinary
          documents US storage by default. The production Atlas and backup regions, Vercel log storage and any
          log destinations, the Cloudinary account region, and the locations for Gmail, WhatsApp and their
          backups require confirmation. The applicable provider agreements and safeguards for transfers from
          Nigeria also require confirmation. You can contact us with questions about these arrangements.
        </p>
      </section>

      <section>
        <h2>Retention and security</h2>
        <p>
          For contact form messages stored on this website, an administrator records the closure or handover
          date and classifies eligible records. Closed enquiries become eligible for automatic deletion after
          90 days. Routine project correspondence becomes eligible after 12 months. Open messages have no
          scheduled deletion. A retention hold blocks scheduled and manual deletion while we need a record
          for a legal duty, contractual obligation, active dispute or financial recordkeeping.
        </p>
        <p>
          This automatic deletion applies to eligible messages in our website database. Gmail and WhatsApp
          conversations, working files stored elsewhere, financial records and provider logs or backups are
          handled separately. Access to the message dashboard requires authentication. Please omit sensitive
          personal data from the contact form.
        </p>
      </section>

      <section>
        <h2>Your data protection rights</h2>
        <p>
          Under the Nigeria Data Protection Act 2023, you may request access to or correction of your data.
          You may also ask for deletion, restriction or portability, object to processing or withdraw consent
          where it is the basis for processing, subject to the conditions in the Act. Use the contact details
          below to exercise these rights. You may lodge a complaint with the Nigeria Data Protection Commission.
          {" "}<a href="https://services.ndpc.gov.ng/breach/">NDPC complaint portal</a>.
        </p>
      </section>
    </>
  );
}
