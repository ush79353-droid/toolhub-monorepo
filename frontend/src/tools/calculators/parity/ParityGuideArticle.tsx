import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PARITY_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground';

export function ParityGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is-parity" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is Parity? A Mathematical Definition
        </h2>
        <p className="mt-3 text-muted-foreground">
          Parity is a mathematical property describing whether an integer is
          even or odd. Every integer is exactly one of those two.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Even Parity
        </h3>
        <p className="mt-2 text-muted-foreground">
          An integer is even when it is divisible by 2 without a remainder.
          Examples: 2, 4, 6, 8, 10, and 0.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Odd Parity
        </h3>
        <p className="mt-2 text-muted-foreground">
          An integer is odd when dividing it by 2 leaves a remainder. Examples:
          1, 3, 5, 7, and 9.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Zero is even.</li>
          <li>Negative integers can also be even or odd.</li>
          <li>Parity applies to integers, not arbitrary fractional values.</li>
          <li>Adding or subtracting 1 changes parity.</li>
          <li>Adding an even integer preserves the original parity.</li>
        </ul>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Parity: Binary and Decimal Parity
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Parity in Base 10
        </h3>
        <p className="mt-2 text-muted-foreground">
          Compute <code className="font-mono">n mod 2</code>. Remainder 0 →
          even; otherwise → odd. Examples: 12 mod 2 = 0 (even); 15 mod 2 = 1
          (odd); 0 mod 2 = 0 (even). The final decimal digit also reveals
          mathematical parity for non-negative integers.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          How to Calculate Binary Parity
        </h3>
        <p className="mt-2 text-muted-foreground">
          Binary numbers consist of 0s and 1s. For computer-science parity,
          count all 1 bits (ignore 0s). An even count means even parity; an odd
          count means odd parity.
        </p>
        <p className="mt-2 text-muted-foreground">
          Example: <code className="font-mono">101101</code> has four 1s → even
          parity.
        </p>
        <div className={calloutClass}>
          Do not confuse mathematical parity of a decimal value with bit-count
          parity of its binary form. Decimal 11 is odd as an integer, while
          binary <code className="font-mono">1011</code> has three 1s (odd
          bit-count parity)—same label here, but for 10 (
          <code className="font-mono">1010</code>) the integer is even while the
          bit count (two 1s) is also even; for other values they can differ.
        </div>
      </section>

      <section id="cs-parity" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Parity in Computer Science
        </h2>
        <p className="mt-3 text-muted-foreground">
          Digital systems use parity bits for simple error detection in binary
          communication. A parity bit can be added so the total number of 1
          bits is even (even parity) or odd (odd parity), supporting basic data
          integrity checks.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            A parity bit can detect any odd number of bit flips.
          </li>
          <li>
            It cannot reliably detect an even number of bit flips.
          </li>
          <li>It does not identify the exact corrupted bit.</li>
          <li>It does not automatically correct corrupted data.</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Related Omega tools:{' '}
          <Link
            href="/tools/even-parity-bit-calculator"
            className="text-primary hover:underline"
          >
            Even Parity Bit Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/odd-parity-bit-calculator"
            className="text-primary hover:underline"
          >
            Odd Parity Bit Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/binary-converter"
            className="text-primary hover:underline"
          >
            Binary Converter
          </Link>
          .
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...PARITY_FAQS]} />
        </div>
      </section>
    </article>
  );
}
