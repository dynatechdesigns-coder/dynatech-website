import type { Metadata } from "next";
import { legalPages } from "@/lib/site";

const { refund, terms } = legalPages;

export const metadata: Metadata = {
  title: refund.title,
  description: "How to request a cancellation or refund for a Dynatech Labs project, and how eligibility is assessed.",
  alternates: { canonical: refund.href },
};

export default function RefundPolicyPage() {
  return (
    <>
      <h1 className="section-title">{refund.title}</h1>
      <p>
        This policy covers payments for Dynatech Labs services. Read it with the written terms for your
        project and our <a href={terms.href}>{terms.title}</a>. Your rights under applicable Nigerian law apply.
      </p>

      <section>
        <h2>Cancellation and refund eligibility</h2>
        <p>
          We assess each request on its circumstances, including the payments received, the work completed,
          what was delivered, the agreed project terms and your consumer rights. We explain how we arrived
          at any full or partial refund and any amount we retain.
        </p>
        <ul>
          <li>
            <strong>If you cancel:</strong> We consider whether work has begun, the work completed and the
            cancellation terms agreed for your project. Any amount retained for work or a cancellation
            charge must be permitted by the agreement and applicable law. Statutory rights to cancel an
            advance booking, reservation or order still apply.
          </li>
          <li>
            <strong>If we cancel or cannot deliver:</strong> You can request a refund for the undelivered
            portion of the service. The agreed terms and applicable law determine whether a full or partial
            refund is due.
          </li>
          <li>
            <strong>If the service falls short of required standards:</strong> You can ask for the problem
            to be corrected or seek a refund under applicable consumer law, taking into account the extent
            of the service failure.
          </li>
          <li>
            <strong>If you paid twice or were charged the wrong amount:</strong> Send the relevant transaction
            references so we can verify the amount to be returned.
          </li>
        </ul>
        <p>
          <a href="https://fccpc.gov.ng/consumers/consumer-rights-responsibilities/rights-responsibilities/">
            FCCPC guidance on consumer rights
          </a>
        </p>
      </section>

      <section>
        <h2>How to request a refund</h2>
        <p>
          Email <a href="mailto:hello@dynatechlabs.dev">hello@dynatechlabs.dev</a> with your name, project or
          invoice reference, payment date, amount, transaction reference and reason for the request. You can
          attach a receipt with any sensitive details removed. Keep your PIN, passwords, full card number and
          CVV private.
        </p>
        <p>
          We acknowledge refund requests within <strong>two business days</strong> and, where a refund is
          approved, we initiate it within <strong>five business days</strong> of that decision. Refunds are
          returned through the original payment method wherever possible (for example, reversal to the same
          bank account or card, or via the same payment provider). Where that is not possible we agree a
          suitable alternative with you.
        </p>
        <p>
          After initiation, the time for funds to appear depends on the payment provider and the receiving
          bank — card reversals and interbank transfers can take additional business days to settle after the
          provider has processed the refund. We confirm the amount, method and expected provider timing when
          we notify you that the refund has been initiated.
        </p>
        <p>
          Applicable legal time limits apply and your statutory consumer rights are preserved. See the dispute
          section of our <a href={terms.href}>{terms.title}</a> if the issue remains unresolved.
        </p>
      </section>
      <section>
        <h2>What we confirm when a refund is processed</h2>
        <ul>
          <li>The refund amount and the transaction or invoice it relates to.</li>
          <li>The refund method (original payment channel wherever possible) and reference.</li>
          <li>The date the refund was initiated and the expected provider or bank processing window.</li>
          <li>Any statutory rights that apply alongside this policy.</li>
        </ul>
        <p className="muted">
          Timings are measured in business days (Monday to Friday, excluding Nigerian public holidays) from
          receipt of a complete request or from the approval decision, as stated above.
        </p>
      </section>
    </>
  );
}
