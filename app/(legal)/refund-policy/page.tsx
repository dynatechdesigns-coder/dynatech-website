import type { Metadata } from "next";
import { legalPages } from "@/lib/site";

const { refund, terms } = legalPages;

export const metadata: Metadata = {
  title: refund.title,
  description: "How to request a cancellation or refund for a Dynatech labs project, and how eligibility is assessed.",
  alternates: { canonical: refund.href },
};

export default function RefundPolicyPage() {
  return (
    <>
      <h1 className="section-title">{refund.title}</h1>
      <p>
        This policy covers payments for Dynatech labs services. Read it with the written terms for your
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
          Email the address below with your name, project or invoice reference, payment date, amount,
          transaction reference and reason for the request. You can attach a receipt with any sensitive details
          removed. Keep your PIN, passwords, full card number and security code private.
        </p>
        <p>
          If a refund is due, we will confirm the amount, how it will be returned and the expected timing.
          Applicable legal time limits apply. After processing, the time it takes for funds to appear may
          depend on the payment method, provider or bank. See the dispute section of our
          {" "}<a href={terms.href}>{terms.title}</a> if the issue remains unresolved.
        </p>
      </section>
    </>
  );
}
