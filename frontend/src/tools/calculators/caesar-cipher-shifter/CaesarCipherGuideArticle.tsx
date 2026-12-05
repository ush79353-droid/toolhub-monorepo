import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CaesarWheel } from './CaesarWheel';
import { CCS_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

const DECODE_ROWS = [
  { c: 'K', p: 'H' },
  { c: 'H', p: 'E' },
  { c: 'O', p: 'L' },
  { c: 'O', p: 'L' },
  { c: 'R', p: 'O' },
] as const;

export function CaesarCipherGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Caesar Cipher Shifter encodes and decodes text by rotating letters
          a fixed number of places in the alphabet. It is a classical teaching
          tool—not modern cryptography. Related:{' '}
          <Link
            href="/tools/upside-down-text-generator"
            className="text-primary hover:underline"
          >
            Upside Down Text Generator
          </Link>
          {' · '}
          <Link
            href="/tools/angle-of-impact-calculator"
            className="text-primary hover:underline"
          >
            Angle of Impact Calculator
          </Link>
          .
        </p>
      </section>

      <section id="what-is-caesar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is a Caesar Cipher?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A Caesar cipher is a substitution cipher that replaces each letter
          with another letter a fixed distance away in the alphabet. It is named
          after Julius Caesar, who reportedly used a shift of three for military
          messages. Today it is mainly educational: the tiny key space makes it
          trivial to break, but the modulo arithmetic is a clear introduction to
          classical ciphers.
        </p>
        <div className={calloutClass}>
          Example with shift 3: <strong>HELLO → KHOOR</strong>
        </div>
      </section>

      <section id="how-encode-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Does the Caesar Cipher Work? Encoder in Action
        </h2>
        <p className="mt-3 text-muted-foreground">
          Alphabet: ABCDEFGHIJKLMNOPQRSTUVWXYZ. With shift 3 the shifted alphabet
          starts at D: DEFGHIJKLMNOPQRSTUVWXYZABC. Each plaintext letter is
          replaced by the letter in the same position of the shifted alphabet.
          After Z the alphabet wraps around (X → A with shift 3).
        </p>
        <div className={formulaBox}>
          <p className="font-medium">E(x) = (x + k) mod N</p>
          <p>
            E(x) = encrypted position · x = original position · k = shift · N =
            alphabet length (26 for Latin)
          </p>
        </div>
      </section>

      <section id="how-decode-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Caesar Cipher Decoder Example — How to Translate Encrypted Text
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">D(x) = (x − k) mod N</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Ciphertext <strong>KHOOR</strong> with shift 3 decodes to{' '}
          <strong>HELLO</strong>.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[14rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">
                  Ciphertext
                </th>
                <th className="py-2 pr-3 font-semibold text-accent">
                  Shift −3
                </th>
                <th className="py-2 font-semibold text-accent">Plaintext</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {DECODE_ROWS.map((row, i) => (
                <tr key={`${row.c}-${i}`} className="border-b border-border">
                  <td className="py-2 pr-3">{row.c}</td>
                  <td className="py-2 pr-3">← 3</td>
                  <td className="py-2">{row.p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="caesar-wheel" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The Caesar Wheel: a Hands-On Caesar Cipher Solver
        </h2>
        <p className="mt-3 text-muted-foreground">
          Two concentric alphabets show the mapping. The outer ring is
          plaintext; the inner ring is ciphertext for the current shift. Rotate
          the relationship by changing the order value in the calculator—the
          wheel uses the same normalized shift as the engine.
        </p>
        <div className="mt-4 max-w-md">
          <CaesarWheel shift={3} mode="encode" />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Illustration above uses shift 3 (A→D). Change the calculator shift to
          update the live wheel in the sidebar.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the Caesar Cipher Shifter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your original or encrypted message.</li>
          <li>Select the alphabet (preserve-case Latin is the default).</li>
          <li>Enter the shift (order) value.</li>
          <li>Choose Encode or Decode.</li>
          <li>Read the result; share or reset as needed.</li>
        </ol>
        <div className={calloutClass}>
          Encode: HELLO + 3 → KHOOR. Decode: KHOOR − 3 → HELLO. Encode then
          decode with the same k restores the original text.
        </div>
      </section>

      <section id="caesar-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...CCS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
