import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PB_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const codeBox =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 px-3 py-2 font-mono text-sm text-accent';

export function ParityBitGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Parity Bit Calculator adds or checks a single parity bit so a
          binary message has an even or odd number of 1-bits—useful for basic
          transmission error detection.
        </p>
      </section>

      <section id="pb-error" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is an error?</h2>
        <p className="mt-3 text-muted-foreground">
          In digital communication, an error is an unintended change to bits—noise,
          interference, or storage faults flipping 0↔1. Data integrity techniques
          such as parity help receivers notice that something went wrong.
        </p>
      </section>

      <section id="pb-detect" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Error detection and correction
        </h2>
        <p className="mt-3 text-muted-foreground">
          Detection flags that a message is inconsistent with its check bits.
          Correction also identifies which bits to flip. Single parity detects
          certain errors but does not locate or repair them. Stronger codes
          (CRC, Hamming, Reed–Solomon) add more protection.
        </p>
      </section>

      <section id="pb-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a parity bit?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A parity bit is an extra 0 or 1 chosen so the total count of 1-bits in
          the protected message is even or odd.
        </p>
        <div className={calloutClass}>
          <p>
            <strong>Even parity:</strong> total ones must be even.
          </p>
          <p className="mt-1">
            <strong>Odd parity:</strong> total ones must be odd.
          </p>
        </div>
        <div className={codeBox}>
          Data 1011001 (4 ones) → even P=0 → 10110010 · odd P=1 → 10110011
        </div>
      </section>

      <section id="pb-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate an odd or even parity bit
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>Even:</strong> P = numberOfOnes % 2
          </p>
          <p>
            <strong>Odd:</strong> P = 1 − (numberOfOnes % 2)
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Count ones in the data, apply the formula, append P, then optionally
          re-count ones in the full message to confirm the parity condition.
        </p>
      </section>

      <section id="pb-detect-bits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Parity bits for the detection of errors
        </h2>
        <p className="mt-3 text-muted-foreground">
          The receiver counts ones in the arrived string. If even parity was
          agreed and the count is odd (or vice versa for odd parity), a parity
          error is flagged—typically an odd number of flips.
        </p>
        <div className={codeBox}>
          10110010 → 4 ones → valid even · invalid odd
          {'\n'}
          10110011 → 5 ones → invalid even · valid odd
        </div>
        <div className={calloutClass}>
          Even-numbered flips can leave parity looking valid. Single parity
          never points to the exact bad bit.
        </div>
      </section>

      <section id="pb-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our Parity Bit Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your binary message (generate) or full received string (verify).</li>
          <li>Choose even or odd parity.</li>
          <li>Review the 1-bit count and generated or trailing parity bit.</li>
          <li>Copy the parity-protected message when generating.</li>
          <li>Read the verification status and step explanation.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Input <code>1011001</code> · even → P=<strong>0</strong> · message{' '}
            <code>10110010</code>
          </p>
          <p>
            Same data · odd → P=<strong>1</strong> · message{' '}
            <code>10110011</code>
          </p>
        </div>
      </section>

      <section id="pb-final" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          A final bit on parity bits
        </h2>
        <p className="mt-3 text-muted-foreground">
          Parity is a lightweight integrity check—fast and easy to teach—but
          limited. When you need stronger guarantees, move to checksums, CRCs,
          or codes that can locate and correct errors.
        </p>
      </section>

      <section id="pb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
