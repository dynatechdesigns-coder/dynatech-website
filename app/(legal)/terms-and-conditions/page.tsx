import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { brandName, businessName, legalEffectiveDate, legalPages } from "@/lib/site";

const { terms, refund, privacy } = legalPages;

export const revalidate = 60;

export const metadata: Metadata = {
  title: terms.title,
  description: "Dynatech Labs terms for project scope, payments, service delivery, cancellations and disputes.",
  alternates: { canonical: terms.href },
};

export default async function TermsPage() {
  const { profile } = await getContent();
  const contactEmail = profile.email;

  return (
    <>
      <h1 className="section-title">{terms.title}</h1>
      <p><strong>Effective date:</strong> {legalEffectiveDate}</p>
      <p>
        {businessName} is a Nigerian sole proprietorship registered with the Corporate Affairs Commission (CAC)
        and operates the {brandName} website at this domain.
        We provide software development, cybersecurity, AI solutions, graphic design and digital services.
        These terms apply to this website and to services we agree with you in writing. They do not replace the
        separate terms, privacy notices or licence conditions that apply to independently hosted products,
        repositories, app marketplaces or third-party platforms linked from this site.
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
          Payment options include bank transfer and hosted payment links issued through licensed payment providers
          (such as Paystack or Moniepoint) where we issue them for your project. International card payments are
          only available where the applicable provider and our account support them and we offer that option in the
          quote — we do not claim Flutterwave international payments are already enabled. Eligible cards can be used
          on the provider&apos;s hosted payment page when that option is offered. Use the payment details in the
          agreed quote or invoice and keep the receipt or transaction reference. This website has no built-in
          checkout and no card collection fields. Enter card details only on the provider&apos;s hosted payment page.
        </p>
        <p>
          <strong>Card data handling.</strong> Dynatech Labs does not collect, store or process full card numbers,
          PINs or CVVs. Where a card payment is offered, card information is entered and processed directly by the
          licensed payment provider through its hosted payment page under the provider&apos;s own terms and privacy
          notice. Dynatech Labs receives only the transaction information necessary to verify the payment and
          reconcile it against the invoice — typically payer name (as returned by the provider), payment date,
          amount, status/currency, reference and provider confirmation — and not the card details themselves.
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
        <h2>Software products and cybersecurity tools</h2>
        <p>
          {brandName} may describe or link to software products such as Dynatech Guardian, integrations and
          experimental or beta tools. Use those products only as permitted by their applicable product terms
          and only on systems, repositories, networks and data you own or are expressly authorised to assess.
          You must not use any {brandName} tool or guidance to conduct unauthorised scanning, interception,
          disruption, access or other unlawful activity.
        </p>
        <p>
          Automated security checks and AI-assisted recommendations are aids only. They may miss issues,
          report false positives or false negatives and do not cover every threat, configuration or dependency.
          Human review and professional judgement are required before you rely on any output. Using a security
          tool does not guarantee that a system is free from vulnerabilities or fit for a particular purpose.
        </p>
        <p>
          Unless we agree otherwise in writing, {brandName} retains intellectual property in its website,
          branding, product code, methodologies and pre-existing materials. Project deliverables and
          licensing for client work are defined in the written terms for that project. Open-source and
          third-party components remain subject to their own licence terms, notices and restrictions.
        </p>
        <p>
          Tools marked in development, experimental or beta may change, be withdrawn or produce incomplete
          results. Do not use them for production-critical decisions without independent verification.
        </p>
        <p>
          If you believe you have found a security vulnerability in {brandName}&apos;s services or publicly
          accessible properties, report it promptly to{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Provide enough detail for us to investigate. Do not access, modify or exfiltrate data beyond
          what is reasonably necessary to demonstrate the issue. We will acknowledge good-faith reports and
          work with you where appropriate, subject to applicable law.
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
