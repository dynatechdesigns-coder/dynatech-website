import type { Metadata } from "next";
import { businessName, legalPages } from "@/lib/site";

const { terms, refund, privacy } = legalPages;

export const metadata: Metadata = {
  title: terms.title,
  description: "Dynatech labs terms for project scope, payments, service delivery, cancellations and disputes.",
  alternates: { canonical: terms.href },
};

export default function TermsPage() {
  return (
    <>
      <h1 className="section-title">{terms.title}</h1>
      <p>
        {businessName} is a Nigerian sole proprietorship registered with the Corporate Affairs Commission (CAC)
        and operates the Dynatech labs website.
        We provide software development, cybersecurity, AI solutions, graphic design and digital services.
        These terms describe how project engagements work alongside the written terms agreed for each project.
      </p>

      <section>
        <h2>Project scope and payment</h2>
        <p>
          We agree the scope, deliverables, price, currency, any applicable taxes or charges, and payment
          dates with each client in writing before work begins. Any deposit, milestone payment or instalment
          is specific to the project and set out in its written terms. If the scope changes, we agree any
          changes to fees and dates in writing before the additional work begins.
        </p>
        <p>
          Payment options include bank transfer and payment links issued through external payment providers.
          Eligible cards can be used on the provider&apos;s hosted payment page where that option is available.
          Use the payment details in the agreed quote or invoice and keep the receipt or transaction reference.
          This website has no built-in checkout. Enter card details only on the provider&apos;s payment page.
        </p>
      </section>

      <section>
        <h2>Delivery and customer responsibilities</h2>
        <p>
          We agree the project start date, milestones, expected delivery dates and handover method with each
          client. The schedule may depend on agreed payments, access, materials, feedback or approvals. If a
          delay affects delivery, we will tell you and discuss revised dates.
        </p>
        <p>
          Provide accurate instructions, respond to requests for feedback and approvals, and supply materials
          and access you have permission to share. For cybersecurity work, provide written authorisation for
          the systems and activities within the agreed scope. Use a secure channel for credentials and other
          sensitive project materials.
        </p>
      </section>

      <section>
        <h2>Cancellation, refunds and disputes</h2>
        <p>
          We agree cancellation terms with each client in writing, subject to applicable consumer rights.
          Email us to request a cancellation or raise an issue. Include your project or invoice reference and
          the outcome you are seeking. Our <a href={refund.href}>{refund.title}</a> explains how we assess
          cancellation and refund requests.
        </p>
        <p>
          Nigerian law applies. If a dispute remains unresolved, eligible consumers can contact the Federal
          Competition and Consumer Protection Commission (FCCPC). You may also seek remedies through a court
          with jurisdiction. Your statutory consumer rights apply alongside these terms.
          {" "}<a href="https://fccpc.gov.ng/consumers/complaint-handling/">FCCPC complaint information</a>.
        </p>
        <p>See our <a href={privacy.href}>{privacy.title}</a> for how we handle personal data.</p>
      </section>
    </>
  );
}
