import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EVEN_PARITY_BIT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground';

export function EvenParityBitGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Even Parity Bit Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          With this tool, you can calculate the even parity bit of a binary
          number and verify whether a binary message has the correct even
          parity. Generate a parity bit for a message or check whether an
          existing binary message passes an even parity test.
        </p>
      </section>

      <section id="what-is-even-parity" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is even parity?
        </h2>
        <p className="mt-3 text-muted-foreground">
          In binary communication, a parity bit is an extra bit added so the
          receiver can detect some transmission errors. Even parity requires the
          total number of 1s in the message—including the parity bit—to be even.
          The sender computes the bit; the receiver recounts all 1s and flags an
          error when the count is odd.
        </p>
        <p className="mt-3 text-muted-foreground">
          Example — original message <code className="font-mono">1011</code>{' '}
          has three 1s, so the parity bit is 1. The resulting message{' '}
          <code className="font-mono">10111</code> has four 1s (even).
        </p>
        <div className={calloutClass}>
          Parity can detect an odd number of bit flips, but an even number of
          flips can preserve parity. A valid parity result does not guarantee
          that the entire message is error-free.
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate an even parity bit
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Method 1: Count the number of 1s
        </h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Count the 1s in the original binary message.</li>
          <li>If the count is even, use parity bit 0; if odd, use 1.</li>
          <li>Insert the bit at the agreed position.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Method 2: Use modulo 2
        </h3>
        <p className="mt-2 text-muted-foreground">
          Parity bit = (number of 1s) MOD 2. Examples: 4 MOD 2 = 0, 5 MOD 2 = 1,
          6 MOD 2 = 0, 7 MOD 2 = 1.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Worked examples
        </h3>
        <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`Message: 1011010
Ones: 4 → 4 MOD 2 = 0 → parity bit 0
Appended: 10110100 (still 4 ones → even)

Message: 1011
Ones: 3 → 3 MOD 2 = 1 → parity bit 1
Appended: 10111 (4 ones → even)`}
        </pre>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our Even Parity Bit Calculator?
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Generate mode
        </h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Generate.</li>
          <li>Enter a binary message of 0s and 1s.</li>
          <li>Choose a parity bit position or leave blank to append.</li>
          <li>Read the generated bit, final message, and even-parity status.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">Check mode</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Check.</li>
          <li>Enter the received binary message (including parity).</li>
          <li>Specify the parity bit position or leave blank for the last bit.</li>
          <li>View Valid or Invalid Even Parity based on the total ones count.</li>
        </ol>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other odd and even parity generators and checkers
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/check-digit-calculator"
              className="text-primary hover:underline"
            >
              Check Digit Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/binary-converter"
              className="text-primary hover:underline"
            >
              Binary Converter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/binary-to-hexadecimal-converter"
              className="text-primary hover:underline"
            >
              Binary to Hexadecimal Converter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/binary-to-octal-converter"
              className="text-primary hover:underline"
            >
              Binary to Octal Converter
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Parity Calculator, Odd Parity Bit Calculator, and Parity Bit Calculator
          are linked only when those Omega routes are developed.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...EVEN_PARITY_BIT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
