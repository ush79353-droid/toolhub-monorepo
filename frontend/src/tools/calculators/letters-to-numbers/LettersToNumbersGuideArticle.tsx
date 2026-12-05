import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { alphabetTable, LTN_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

function MappingTable({
  rows,
}: {
  rows: { letter: string; number: number }[];
}) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[280px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left">
            <th className="py-2 pr-3 font-semibold">Letter</th>
            <th className="py-2 font-semibold">Number</th>
          </tr>
        </thead>
        <tbody className="text-muted-foreground">
          {rows.map((r) => (
            <tr key={r.letter} className="border-b border-border/70">
              <td className="py-1.5 pr-3 font-medium">{r.letter}</td>
              <td className="py-1.5 tabular-nums">{r.number}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LettersToNumbersGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Letters to Numbers Converter turns alphabetic text into numerical
          forms—and back again when the encoding is reversible—using A1Z26,
          zero-based indexing, reversed alphabet, ASCII, hex, binary, and T9.
        </p>
      </section>

      <section id="ltn-patterns" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to convert letters to numbers: different patterns explained
        </h2>
        <p className="mt-3 text-muted-foreground">
          Letters can be represented as alphabet positions, computer code units,
          or telephone keypad digits. Each mapping has a different purpose—puzzles,
          programming, or legacy phone entry—so pick the method that matches
          your goal.
        </p>
      </section>

      <section id="ltn-a1z26" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">The A1Z26 cipher</h2>
        <p className="mt-3 text-muted-foreground">
          A=1, B=2, …, Z=26. Conversion is case-insensitive.
        </p>
        <div className={formulaBox}>
          <p>
            Example: <strong>HELLO = 8-5-12-12-15</strong>
          </p>
        </div>
        <MappingTable rows={alphabetTable((i) => i + 1)} />
      </section>

      <section id="ltn-a0z25" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Zero-based indexing (A0Z25)
        </h2>
        <p className="mt-3 text-muted-foreground">
          A=0 through Z=25—the same order as A1Z26, shifted down by one. Useful
          in programming indexes.
        </p>
        <div className={formulaBox}>
          <p>
            Example: <strong>HELLO = 7-4-11-11-14</strong>
          </p>
        </div>
        <MappingTable rows={alphabetTable((i) => i)} />
      </section>

      <section id="ltn-reversed" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Reversed alphabet</h2>
        <p className="mt-3 text-muted-foreground">
          A=26, B=25, …, Z=1. A simple substitution used in puzzles and
          classroom ciphers.
        </p>
        <div className={formulaBox}>
          <p>
            Example: <strong>HELLO = 19-22-15-15-12</strong>
          </p>
        </div>
        <MappingTable rows={alphabetTable((i) => 26 - i)} />
      </section>

      <section id="ltn-ascii" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">ASCII / Unicode</h2>
        <p className="mt-3 text-muted-foreground">
          Characters map to numeric code units. Classic ASCII is 0–127; this
          converter accepts 0–255 code units and rejects higher Unicode code
          points (use a UTF-8 tool for those).
        </p>
        <div className={formulaBox}>
          <p>A = 65 · a = 97 · Space = 32 · HI = 72 73</p>
        </div>
      </section>

      <section id="ltn-hex" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hex ASCII / Unicode
        </h2>
        <p className="mt-3 text-muted-foreground">
          Same bytes as ASCII mode, written in hexadecimal (uppercase, two
          digits).
        </p>
        <div className={formulaBox}>
          <p>A = 41 · B = 42 · HI = 48 49</p>
        </div>
      </section>

      <section id="ltn-binary" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Binary ASCII / Unicode
        </h2>
        <p className="mt-3 text-muted-foreground">
          Each code unit becomes an 8-bit string with leading zeros preserved.
        </p>
        <div className={formulaBox}>
          <p>A = 01000001 · B = 01000010 · HI = 01001000 01001001</p>
        </div>
      </section>

      <section id="ltn-t9" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Telephone letters to numbers (T9 system)
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[240px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Number</th>
                <th className="py-2 font-semibold">Letters</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[
                ['2', 'ABC'],
                ['3', 'DEF'],
                ['4', 'GHI'],
                ['5', 'JKL'],
                ['6', 'MNO'],
                ['7', 'PQRS'],
                ['8', 'TUV'],
                ['9', 'WXYZ'],
              ].map(([n, L]) => (
                <tr key={n} className="border-b border-border/70">
                  <td className="py-2 pr-3 font-mono">{n}</td>
                  <td className="py-2">{L}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          HELLO → 4-3-5-5-6. Reverse mode expands digits to letter sets because
          keypad digits are not unique.
        </div>
      </section>

      <section id="ltn-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How our letters to numbers converter works
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the text (or numeric tokens for reverse).</li>
          <li>Select the conversion method.</li>
          <li>Choose Letters→Numbers or Numbers→Letters.</li>
          <li>Review the live result.</li>
          <li>Copy or share the output.</li>
        </ol>
      </section>

      <section id="ltn-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...LTN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
