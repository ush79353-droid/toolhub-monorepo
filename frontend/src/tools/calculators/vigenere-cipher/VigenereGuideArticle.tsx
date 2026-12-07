import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  buildVigenereSquare,
  normalizeKey,
  vigenereTransform,
} from './calculation';
import { VIG_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm text-accent';

const helloEnc = vigenereTransform('HELLO', normalizeKey('KEY'), 'encode').output;
const helloDec = vigenereTransform(helloEnc, normalizeKey('KEY'), 'decode').output;
const lemonEnc = vigenereTransform(
  'ATTACKATDAWN',
  normalizeKey('LEMON'),
  'encode'
).output;
const square = buildVigenereSquare();
const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function VigenereGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Vigenère cipher is a classical polyalphabetic substitution cipher:
          a keyword supplies a sequence of Caesar shifts that repeat across the
          message. This calculator encodes and decodes English letters with that
          repeating key while keeping spaces, digits, and punctuation intact.
        </p>
        <div className={calloutClass}>
          Classic check: HELLO + KEY →{' '}
          <span className="font-mono">{helloEnc}</span>; decode restores{' '}
          <span className="font-mono">{helloDec}</span>.
        </div>
        <div className={tipClass}>
          Educational and historical only—never use Vigenère to protect modern
          secrets.
        </div>
      </section>

      <section id="vig-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the Vigenère cipher?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Unlike a Caesar cipher, which shifts every letter by the same amount,
          Vigenère uses a keyword so each letter can be shifted differently. Map
          A=0…Z=25, add (or subtract) the key letter’s value, and wrap with
          modulo 26. The keyword repeats for as many alphabetic characters as the
          message contains.
        </p>
        <p className="mt-3 text-muted-foreground">
          The form taught today as “Vigenère” matches the repeating-key method
          published by Giovan Battista Bellaso (1553). Blaise de Vigenère later
          described an autokey variant; the simpler repeating-key cipher took his
          name in later centuries and was once called “le chiffre indéchiffrable”
          before systematic cryptanalysis defeated it.
        </p>
      </section>

      <section id="vig-encode" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use a Vigenère cipher — Vigenère cipher encoder
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the plaintext.</li>
          <li>Choose an alphabetic encryption key.</li>
          <li>Repeat the key across alphabetic letters only.</li>
          <li>Convert letters to positions 0–25.</li>
          <li>Add plaintext and key values.</li>
          <li>Apply modulo 26.</li>
          <li>Convert results back to letters.</li>
        </ol>
        <div className={formulaClass}>
          C<sub>i</sub> = (P<sub>i</sub> + K<sub>i</sub>) mod 26
        </div>
        <p className="mt-3 text-muted-foreground">
          Example — plaintext HELLO, key KEY → expanded KEYKE:
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Plain</th>
                <th className="px-3 py-2 font-semibold">Key</th>
                <th className="px-3 py-2 font-semibold">Cipher</th>
              </tr>
            </thead>
            <tbody className="font-mono text-muted-foreground">
              {[
                ['H', 'K', 'R'],
                ['E', 'E', 'I'],
                ['L', 'Y', 'J'],
                ['L', 'K', 'V'],
                ['O', 'E', 'S'],
              ].map(([p, k, c]) => (
                <tr key={p! + k!} className="border-b border-border">
                  <td className="px-3 py-2 text-accent">{p}</td>
                  <td className="px-3 py-2">{k}</td>
                  <td className="px-3 py-2 text-accent">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 font-mono text-sm text-accent">
          Result: {helloEnc}
        </p>
        <p className="mt-2 text-muted-foreground">
          Another classic vector: ATTACKATDAWN + LEMON →{' '}
          <span className="font-mono text-accent">{lemonEnc}</span>.
        </p>
      </section>

      <section id="vig-decode" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to decrypt a Vigenère cipher — Vigenère cipher decoder
        </h2>
        <p className="mt-3 text-muted-foreground">
          Decryption uses the same key stream and subtracts instead of adding.
          Adding 26 before the modulo keeps intermediate results non-negative.
        </p>
        <div className={formulaClass}>
          P<sub>i</sub> = (C<sub>i</sub> − K<sub>i</sub> + 26) mod 26
        </div>
        <p className="mt-3 text-muted-foreground">
          Ciphertext {helloEnc} with key KEY decrypts to{' '}
          <span className="font-mono text-accent">{helloDec}</span>. You must use
          the same key that encrypted the message.
        </p>
      </section>

      <section id="vig-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">The Vigenère table</h2>
        <p className="mt-3 text-muted-foreground">
          The tabula recta lists every Caesar-shifted alphabet. Rows are plaintext
          letters; columns are key letters. The cell at row P and column K is the
          ciphertext letter for encode (equivalently, row shift P applied to K).
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="border-collapse text-center font-mono text-[10px] sm:text-xs">
            <thead>
              <tr className="bg-muted/40">
                <th className="sticky left-0 bg-muted/40 px-1.5 py-1 text-accent">
                  ·
                </th>
                {ALPHA.split('').map((c) => (
                  <th key={c} className="px-1.5 py-1 font-semibold text-accent">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {square.map((row, r) => (
                <tr key={ALPHA[r]} className="border-t border-border">
                  <th className="sticky left-0 bg-white px-1.5 py-1 font-semibold text-accent">
                    {ALPHA[r]}
                  </th>
                  {row.map((cell, c) => (
                    <td key={`${r}-${c}`} className="px-1.5 py-1 text-muted-foreground">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="vig-how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the Vigenère cipher calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter or paste the text you want to transform.</li>
          <li>Enter a valid alphabetic key (letters only count).</li>
          <li>Select Encode or Decode.</li>
          <li>Review the generated output.</li>
          <li>Copy or share the result; use Reload/Clear to reset.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Spaces and punctuation remain in place and do not advance the key.
          Switching modes recalculates from your original input with the same
          key.
        </p>
        <div className={calloutClass}>
          Related tools:{' '}
          <Link
            href="/tools/caesar-cipher-shifter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Caesar Cipher Shifter
          </Link>
          {' · '}
          <Link
            href="/tools/ascii-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            ASCII Converter
          </Link>
          {' · '}
          <Link
            href="/tools/binary-to-text-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Binary to Text Converter
          </Link>
          {' · '}
          <Link
            href="/tools/hex-to-text-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Hex-to-Text Converter
          </Link>
        </div>
      </section>

      <section id="vig-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...VIG_FAQS]} />
        </div>
      </section>
    </article>
  );
}
