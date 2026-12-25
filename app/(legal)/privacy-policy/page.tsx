import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { brandName, businessName, legalEffectiveDate, legalPages } from "@/lib/site";
import { PrivacySettingsLink } from "../../components/AnalyticsConsent";

const { privacy } = legalPages;

export const revalidate = 60;

export const metadata: Metadata = {
  title: privacy.title,
  description: "How Dynatech Labs uses website and enquiry data, and how to exercise your Nigerian data protection rights.",
  alternates: { canonical: privacy.href },
};

export default async function PrivacyPolicyPage() {
  const { profile } = await getContent();
  const contactEmail = profile.email;

  return (
    <>
      <h1 className="section-title">{privacy.title}</h1>
      <p><strong>Effective date:</strong> {legalEffectiveDate}</p>
      <p>
        {businessName}, a CAC-registered Nigerian sole proprietorship operating publicly as {brandName}, is the
        data controller for the personal data described here. This notice covers visits to the {brandName} website,
        project enquiries and related payment or support correspondence. We may update this notice from time to
        time by publishing a revised version on this page with a new effective date.
      </p>
      <p>
        Our registered business address is shown in the contact section at the end of this page when it has been
        provided there.
      </p>

      <section>
        <h2>Lawful purposes</h2>
        <p>
          We process personal data under the Nigeria Data Protection Act 2023 for the purposes described below.
          Depending on the activity, the lawful bases include taking steps at your request before a contract,
          performing a contract, complying with a legal obligation, our legitimate interests in running and
          securing the website and responding to enquiries, and your consent where we ask for optional analytics.
          You may withdraw consent for analytics at any time without affecting other processing described here,
          subject to the Act.
        </p>
      </section>

      <section>
        <h2>Information we use and why</h2>
        <ul>
          <li>
            <strong>Contact form.</strong> We collect your name, email address, selected service and message.
            We store submissions in MongoDB with the submission date and a read status so the business can
            review them through its private dashboard. We use the details to reply and take steps you request
            before entering a contract, or for our legitimate interest in responding to other enquiries.
            Your name, email address and message are required for the form. A hidden field used only for
            spam detection is discarded and not stored. You can also email or call us.
          </li>
          <li>
            <strong>CV and résumé files.</strong> Selected PDF files or external links published on this website
            relate exclusively to the founder of {brandName} for recruitment and professional presentation. They
            can include the founder&apos;s personal information and are served from our hosting infrastructure
            when you choose to view or download them. These pages are not intended for indexing by search engines.
            We store uploaded files in MongoDB until an administrator removes or replaces them.
          </li>
          <li>
            <strong>Promotional links.</strong> Some pages on this site, such as branded share links for
            software products, may redirect your browser to a separately hosted application or external site.
            That destination handles information under its own notice. This website&apos;s privacy notice does
            not govern those independent products.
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
            <strong>Payments.</strong> This site has no checkout, no payment form and no card collection fields.
            When you pay by bank transfer or follow a hosted payment link we issue through a licensed payment
            provider (such as Paystack or Moniepoint), the bank or provider collects and processes payment details
            on its hosted payment page under its own terms and privacy notice. International card payments are
            only available where the applicable provider and our account support them and we offer that option —
            we do not claim Flutterwave international payments are already enabled. Dynatech Labs does not
            collect, store or process full card numbers, PINs or CVVs. {brandName} receives only the
            transaction information necessary to verify the payment and reconcile it against the invoice —
            typically payer name (as returned by the provider), payment date, amount, status/currency, reference
            and provider confirmation — and not the card details themselves. We use those details to verify
            payments and reconcile invoices under the contract, meet legal recordkeeping obligations where
            applicable, and resolve payment discrepancies, refunds or disputes. Keep card details, PINs and
            CVVs out of the contact form and messages to us.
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
          The private admin area uses an httpOnly sign-in cookie (typically up to eight hours) so authorised
          staff can manage content, messages and analytics. It is not used for advertising. The contact form limits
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
          <strong>What we have verified.</strong> The website is deployed on Vercel (hosting and delivery);
          application data for the contact form and analytics totals is stored in MongoDB Atlas; images uploaded
          through the admin panel are stored on Cloudinary and delivered from its CDN; email and WhatsApp
          correspondence is handled by Gmail and WhatsApp respectively. A sample production request was observed
          to route via London, UK and execute in Washington, D.C., US; our configured Atlas connection string
          points to the Paris (eu-west-3) region; Cloudinary documents US-based storage by default in its
          public documentation. These observations describe current infrastructure as seen from request headers
          and configuration — they are not contractual guarantees about exclusive data residency.
        </p>
        <p>
          <strong>International transfers.</strong> The providers above may process data outside Nigeria, including
          in the United States and the European Union. Cross-border transfers are subject to the protections of
          the Nigeria Data Protection Act 2023 (including Chapter VIII on cross-border transfers) and to each
          provider&apos;s own contractual and technical safeguards. The specific provider agreements (including Data
          Processing Agreements / DPAs) and the documented transfer safeguards for this deployment have not yet
          been independently verified — see the owner verification checklist held privately. We do not claim that
          any particular hosting location or agreement is in place beyond what is stated as verified above. You
          can contact us at <a href={`mailto:${contactEmail}`}>{contactEmail}</a> with questions about these arrangements.
        </p>
      </section>

      <section>
        <h2>Retention and security</h2>
        <p>
          For contact form messages stored on this website, an administrator records the closure or handover
          date and classifies eligible records. Closed enquiries become eligible for automatic deletion after
          90 days. Routine project correspondence becomes eligible after 12 months. Open messages have no
          scheduled deletion. A retention hold blocks scheduled and manual deletion while we need a record
          for a legal duty, contractual obligation, active dispute or financial recordkeeping. No automatic
          deletion runs without an administrator action — eligibility does not trigger removal on its own.
        </p>
        <p>
          This retention schedule applies to eligible messages in our website database. Gmail and WhatsApp
          conversations, working files stored elsewhere, financial records and provider logs or backups are
          handled separately. Published CV files are reviewed every 90 days and superseded versions are
          removed within 30 days after replacement (see CV retention below). Access to the
          message dashboard requires authentication. Please omit sensitive personal data from the contact form.
        </p>
        <h3>Founder CV retention lifecycle</h3>
        <ul>
          <li><strong>Review every 90 days.</strong> We review each published CV to confirm it is current, accurate and limited to professional information needed for recruitment.</li>
          <li><strong>Minimise sensitive data.</strong> CVs exclude unnecessary sensitive personal information (such as full residential address, government ID numbers, or private contact details beyond the business email).</li>
          <li><strong>Superseded files.</strong> When a CV is replaced, the previous file or link is removed within 30 days after the new version is published.</li>
          <li><strong>No automatic destructive deletion.</strong> No CV is deleted automatically without an administrator confirming the action. Deletion is manual and auditable.</li>
        </ul>
      </section>

      <section>
        <h2>Security incidents and breach communications</h2>
        <p>
          We apply reasonable technical and organisational measures to protect the information described here,
          including access controls for administrative areas and transport security for this site. No method
          of transmission or storage is completely secure. If we become aware of a personal data breach that is
          likely to affect your rights and freedoms, we will assess it and, where the Nigeria Data Protection
          Act 2023 requires, notify the Nigeria Data Protection Commission and affected individuals without
          undue delay. If you believe your interaction with us has been compromised, email{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a> so we can review the concern.
        </p>
      </section>

      <section>
        <h2>Your data protection rights</h2>
        <p>
          Under the Nigeria Data Protection Act 2023, you may request access to, correction of, or deletion of
          your personal data, ask us to restrict processing, request portability where it applies, object to
          processing based on legitimate interests, and withdraw consent where consent is the basis (such as
          optional analytics), subject to the conditions in the Act. We may need to verify your request and
          may retain certain records where the law, an active contract, dispute or security requirement
          requires it.
        </p>
        <p>
          For data protection requests, email{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. You may also use the phone and address in the
          contact section at the end of this page. You may lodge a
          complaint with the Nigeria Data Protection Commission if you believe our processing infringes the
          Act. See the <a href="https://ndpc.gov.ng/" target="_blank" rel="noopener noreferrer">Nigeria Data Protection Commission — Official website (ndpc.gov.ng)</a>.
        </p>
      </section>

      <section>
        <h2>Registration and recordkeeping</h2>
        <p>
          Depending on our activities and data volumes under the Nigeria Data Protection Act 2023,{" "}
          {brandName} may owe duties to register with the Nigeria Data Protection Commission, maintain
          Records of Processing Activities, conduct Data Protection Impact Assessments and document
          safeguards for international transfers. The lawful bases identified above describe why we process
          the contact form and analytics data we actually collect; they do not imply we have completed
          registration, filed reports, or finalised transfer instruments for every arrangement listed.
        </p>
        <p>
          Professional advice should confirm which obligations and thresholds apply to this business. The
          confirmed provider regions, backup locations and the specific Data Processing Agreements and
          transfer safeguards for this deployment are tracked in the private owner verification checklist
          and are not claimed as verified in this public notice until the owner confirms them.
        </p>
        <p className="muted">
          Reference: <a href="https://ndpc.gov.ng/" target="_blank" rel="noopener noreferrer">Nigeria Data Protection Commission — Official website (ndpc.gov.ng)</a> ·
          Act: Nigeria Data Protection Act 2023.
        </p>
      </section>
    </>
  );
}
