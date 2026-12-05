import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  detectAndCorrect,
  encodeHammingCode,
} from './calculation';
import { HC_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const enc = encodeHammingCode('1011', 'even', false);
const bad = detectAndCorrect('0100011', 'even', false);

export function HammingCodeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Hamming Code Calculator encodes binary data with positional
          parity bits, detects single-bit transmission errors via a syndrome,
          and corrects that bit. Optional SECDED adds overall parity for
          double-error detection.
        </p>
      </section>

      <section id="hc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is Hamming Code?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Hamming Code inserts redundant parity bits so a receiver can locate
          and flip a single corrupted bit. Data bits carry the message; parity
          bits cover overlapping position groups used to form the syndrome.
        </p>
      </section>

      <section id="hc-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Hamming Code works
        </h2>
        <p className="mt-3 text-muted-foreground">
          Parity bits sit at positions 1, 2, 4, 8, … Data bits fill the rest in
          order. For Hamming (7,4) with data <code>1011</code> (even parity),
          this engine produces <strong>{enc.encoded}</strong>.
        </p>
        <div className={calloutClass}>
          Positions (1–7): P1 P2 D P4 D D D → {enc.encoded}
        </div>
      </section>

      <section id="hc-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hamming Code formula
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">2ʳ ≥ m + r + 1</p>
          <p>
            r = parity-bit count · m = data-bit count. The smallest r that
            satisfies the inequality is required.
          </p>
        </div>
      </section>

      <section id="hc-positions" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Parity bit positions
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[300px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Parity</th>
                <th className="py-2 font-semibold">Checks positions</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">P1</td>
                <td className="py-2">1, 3, 5, 7, 9, 11, …</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">P2</td>
                <td className="py-2">2, 3, 6, 7, 10, 11, …</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">P4</td>
                <td className="py-2">4–7, 12–15, …</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="hc-encode" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to encode Hamming Code
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Validate binary data.</li>
          <li>Compute r from 2ʳ ≥ m + r + 1.</li>
          <li>Reserve power-of-two parity slots.</li>
          <li>Insert data bits into remaining positions.</li>
          <li>Set each parity bit for even or odd parity.</li>
          <li>Optionally append overall SECDED parity.</li>
        </ol>
      </section>

      <section id="hc-detect" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to detect an error
        </h2>
        <p className="mt-3 text-muted-foreground">
          Recheck each parity group on the received word. Failed checks set
          syndrome bits; the binary value is the error position (1-based).
        </p>
      </section>

      <section id="hc-correct" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to correct a single-bit error
        </h2>
        <p className="mt-3 text-muted-foreground">
          Flip the bit at the syndrome position, then strip parity positions to
          recover data. Do not claim correction of arbitrary multi-bit errors
          with ordinary Hamming.
        </p>
      </section>

      <section id="hc-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hamming Code example
        </h2>
        <div className={formulaBox}>
          <p>Data 1011 → encode → {enc.encoded}</p>
          <p>Corrupt position 3 → 0100011</p>
          <p>
            Syndrome {bad.syndromeBits} → position {bad.errorPosition} →
            corrected {bad.corrected} → data {bad.extractedData}
          </p>
        </div>
      </section>

      <section id="hc-limits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hamming Code limitations
        </h2>
        <p className="mt-3 text-muted-foreground">
          Standard Hamming corrects one bit. Two flips can look like a wrong
          single-bit error. Extended Hamming (SECDED) detects doubles via
          overall parity but does not correct them. Use stronger codes when
          multi-bit protection is required.
        </p>
      </section>

      <section id="hc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...HC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
