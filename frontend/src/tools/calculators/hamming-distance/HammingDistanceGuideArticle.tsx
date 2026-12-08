import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { HAMMING_FAQS } from './content';
import {
  HammingBitComparisonDiagram,
  HammingCubeDiagram,
  HammingFourBitGraphDiagram,
} from './HammingDiagrams';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'hamming-code-calculator', label: 'Hamming Code Calculator' },
  { slug: 'parity-bit-calculator', label: 'Parity Bit Calculator' },
  { slug: 'binary-converter', label: 'Binary Converter' },
] as const;

export function HammingDistanceGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          The Hamming distance measures how much two equal-length messages
          differ — especially useful in information theory, error detection,
          coding theory, and digital communication. This calculator supports
          binary strings (up to 16 bits) and non-negative decimals (converted
          to binary, then compared at equal width).
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Calculate the Hamming distance.</li>
          <li>Compare binary messages.</li>
          <li>Compare decimal integers via binary.</li>
          <li>See which bit positions differ.</li>
          <li>Explore coding-theory applications.</li>
        </ul>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="hd-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the Hamming distance?
        </h2>
        <p className="mt-3">
          Compare two strings of the same length character by character and
          count mismatches. For binary strings, that count is the number of bit
          flips separating the messages — a core idea in error detection.
        </p>
        <div className={formulaClass}>
          A = 1011101
          <br />
          B = 1001001
          <br />
          Hamming distance = 2 (positions 3 and 5)
        </div>
      </section>

      <section id="hd-where" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Where do we use the Hamming distance?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Error detection in digital communication.</li>
          <li>Error-correcting codes.</li>
          <li>Data transmission reliability.</li>
          <li>Information theory.</li>
          <li>Computer science algorithms.</li>
          <li>Digital signal processing.</li>
          <li>Comparing binary messages.</li>
          <li>Pattern recognition with discrete features.</li>
        </ol>
        <p className="mt-3">
          Related tools:{' '}
          <Link
            href="/tools/hamming-code-calculator"
            className="text-primary underline-offset-2 hover:underline"
          >
            Hamming Code Calculator
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/parity-bit-calculator"
            className="text-primary underline-offset-2 hover:underline"
          >
            Parity Bit Calculator
          </Link>
          .
        </p>
      </section>

      <section id="hd-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate the Hamming distance?
        </h2>
        <p className="mt-3 font-medium">Example 1 — Binary</p>
        <div className={formulaClass}>
          A: 1 0 1 1 1 0 1
          <br />
          B: 1 0 0 1 0 0 1
          <br />
          Differ at positions 3 and 5 → distance 2
        </div>
        <p className="mt-3 font-medium">Example 2 — Binary</p>
        <div className={formulaClass}>
          A = 11101101
          <br />
          B = 10101001
          <br />
          Compare each bit; count every mismatch.
        </div>
        <p className="mt-3 font-medium">Example 3 — Decimal</p>
        <div className={formulaClass}>
          A = 25 → 11001
          <br />
          B = 30 → 11110
          <br />
          Distance = 3
        </div>
        <p className="mt-3">
          Decimals are not compared as digit strings. Convert to binary, pad to
          equal width, then count differing bits.
        </p>
      </section>

      <section id="hd-visualize" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to visualize the Hamming distance?
        </h2>
        <p className="mt-3">
          Differing bits can be highlighted in place, and equal-weight bit
          strings form vertices of a hypercube graph where each edge flips one
          bit.
        </p>
        <HammingBitComparisonDiagram />
        <HammingFourBitGraphDiagram />
        <HammingCubeDiagram />
      </section>

      <section id="hd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...HAMMING_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
