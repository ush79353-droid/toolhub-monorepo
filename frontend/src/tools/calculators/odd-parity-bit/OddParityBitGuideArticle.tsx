import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ODD_PARITY_BIT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground';

export function OddParityBitGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="even-vs-odd" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Even Parity vs. Odd Parity
        </h2>
        <p className="mt-3 text-muted-foreground">
          A parity bit is an additional binary bit used to help detect errors
          during data transmission. The sender adds the bit; the receiver
          verifies that the agreed parity condition still holds.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">Odd Parity</h3>
        <p className="mt-2 text-muted-foreground">
          The total number of 1s, including the parity bit, must be odd. If the
          original number of 1s is even, the parity bit is 1; if odd, the parity
          bit is 0.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">Even Parity</h3>
        <p className="mt-2 text-muted-foreground">
          The total number of 1s, including the parity bit, must be even. If the
          original number of 1s is even, the parity bit is 0; if odd, the parity
          bit is 1.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/50 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">
                  Original number of 1s
                </th>
                <th className="px-3 py-2 font-semibold">Odd parity bit</th>
                <th className="px-3 py-2 font-semibold">Even parity bit</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-t border-border">
                <td className="px-3 py-2">Even</td>
                <td className="px-3 py-2 font-mono">1</td>
                <td className="px-3 py-2 font-mono">0</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Odd</td>
                <td className="px-3 py-2 font-mono">0</td>
                <td className="px-3 py-2 font-mono">1</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Parity bits can detect any odd number of bit flips but cannot reliably
          detect an even number of bit flips. They also do not identify which
          bit flipped or correct the error automatically.
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use Our Odd Parity Generator/Checker?
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Generate Mode
        </h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Generate.</li>
          <li>Enter a binary message.</li>
          <li>Choose the parity bit position (or leave blank to append).</li>
          <li>The calculator counts the number of 1s.</li>
          <li>It calculates the correct odd parity bit.</li>
          <li>It inserts the bit at the selected position.</li>
          <li>It displays the resulting binary message.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: <code className="font-mono">1010</code> has two 1s (even) →
          parity bit <code className="font-mono">1</code> → appended{' '}
          <code className="font-mono">10101</code> (three 1s, odd).
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">Check Mode</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Check.</li>
          <li>Enter a binary message that already contains its parity bit.</li>
          <li>Specify the parity bit position (or leave blank for the last bit).</li>
          <li>The calculator identifies the parity bit.</li>
          <li>It evaluates the remaining data bits.</li>
          <li>It calculates the expected parity bit.</li>
          <li>It compares expected and actual parity bits.</li>
          <li>It displays whether the message has valid odd parity.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: <code className="font-mono">10101</code> with parity at the
          last position — data <code className="font-mono">1010</code> expects{' '}
          <code className="font-mono">1</code>, actual is{' '}
          <code className="font-mono">1</code> → valid odd parity.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other Even and Odd Parity Checkers and Generators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/even-parity-bit-calculator"
              className="text-primary hover:underline"
            >
              Even Parity Bit Calculator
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
          <li>
            <Link
              href="/tools/check-digit-calculator"
              className="text-primary hover:underline"
            >
              Check Digit Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...ODD_PARITY_BIT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
