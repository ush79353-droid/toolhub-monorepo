import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { NTL_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tableWrap = 'mt-4 overflow-x-auto';
const tableClass =
  'w-full min-w-[16rem] border-collapse text-sm text-accent [&_th]:border [&_th]:border-border [&_th]:bg-muted/40 [&_th]:px-2 [&_th]:py-1.5 [&_th]:text-left [&_td]:border [&_td]:border-border [&_td]:px-2 [&_td]:py-1.5';

const A1 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function NumbersToLettersGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Numbers to Letters Converter turns numeric sequences into letters
          or text using alphabet ciphers, character encodings, telephone keypad
          sets, or periodic-table symbols—updating live as you type.
        </p>
      </section>

      <section id="ntl-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a numbers to letters code? Methods of translating numbers to
          letters
        </h2>
        <p className="mt-3 text-muted-foreground">
          Number-to-letter codes assign integers to letters (positions in the
          alphabet) or to character bytes (ASCII/UTF-8). Alphabet indexing is
          not the same as character encoding: “8” may mean H in A1Z26, or a
          backspace control in ASCII. Choose the method that matches your
          puzzle, lesson, or data format.
        </p>
      </section>

      <section id="ntl-a1z26" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Basic A1Z26 cipher (A=1, Z=26)
        </h2>
        <p className="mt-3 text-muted-foreground">
          Each letter’s position in the English alphabet: A=1 … Z=26.
        </p>
        <div className={tableWrap}>
          <table className={tableClass}>
            <thead>
              <tr>
                <th>Number</th>
                <th>Letter</th>
                <th>Number</th>
                <th>Letter</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 13 }, (_, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{A1[i]}</td>
                  <td>{i + 14}</td>
                  <td>{A1[i + 13]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={formulaBox}>
          <p>
            <code>8 5 12 12 15</code> → <strong>HELLO</strong>
          </p>
          <p>
            <code>14 21 13 2 5 18 19</code> → <strong>NUMBERS</strong>
          </p>
        </div>
      </section>

      <section id="ntl-a0z25" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Zero-based indexing (A0Z25)
        </h2>
        <p className="mt-3 text-muted-foreground">
          Programming-style indexes: A=0 … Z=25. Compared with A1Z26, every
          letter’s number is one less.
        </p>
        <div className={formulaBox}>
          <p>
            <code>0 1 2 3 4</code> → <strong>ABCDE</strong>
          </p>
          <p>
            <code>25 0 17 12 0</code> → <strong>ZARMA</strong>
          </p>
        </div>
      </section>

      <section id="ntl-reverse" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Reverse alphabet</h2>
        <p className="mt-3 text-muted-foreground">
          Number 1 maps to Z, 2 to Y, …, 26 to A (1 = last letter).
        </p>
        <div className={formulaBox}>
          <p>
            <code>1 2 3</code> → <strong>ZYX</strong>
          </p>
          <p>
            <code>26 25 24</code> → <strong>ABC</strong>
          </p>
        </div>
      </section>

      <section id="ntl-ascii" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">ASCII / Unicode</h2>
        <p className="mt-3 text-muted-foreground">
          Decimal byte values 0–255 decode as UTF-8 when valid, otherwise as
          Latin-1 code units. Unicode covers far more characters than classic
          7-bit ASCII.
        </p>
        <div className={formulaBox}>
          <p>
            <code>72 101 108 108 111</code> → <strong>Hello</strong>
          </p>
          <p>
            <code>79 109 101 103 97</code> → <strong>Omega</strong>
          </p>
        </div>
      </section>

      <section id="ntl-hex" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hex ASCII / Unicode
        </h2>
        <p className="mt-3 text-muted-foreground">
          Space-separated hex bytes are decoded as UTF-8. Multi-byte characters
          need their full byte sequence.
        </p>
        <div className={formulaBox}>
          <p>
            <code>48 65 6C 6C 6F</code> → <strong>Hello</strong>
          </p>
          <p>
            <code>4F 6D 65 67 61</code> → <strong>Omega</strong>
          </p>
        </div>
      </section>

      <section id="ntl-binary" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Binary ASCII / Unicode
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter exact 8-bit groups. Each group is one byte in a UTF-8 sequence.
        </p>
        <div className={formulaBox}>
          <p>
            <code>01001000</code> = H · <code>01100101</code> = e ·{' '}
            <code>01101100</code> = l
          </p>
          <p>
            Full: <code>01001000 01100101 01101100 01101100 01101111</code> →
            Hello
          </p>
        </div>
      </section>

      <section id="ntl-t9" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Telephone numbers to letters (T9 keypad mapping)
        </h2>
        <div className={tableWrap}>
          <table className={tableClass}>
            <thead>
              <tr>
                <th>Key</th>
                <th>Letters</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['2', 'ABC'],
                ['3', 'DEF'],
                ['4', 'GHI'],
                ['5', 'JKL'],
                ['6', 'MNO'],
                ['7', 'PQRS'],
                ['8', 'TUV'],
                ['9', 'WXYZ'],
              ].map(([k, v]) => (
                <tr key={k}>
                  <td>{k}</td>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          T9 is ambiguous—one digit sequence can spell many letter strings. The
          converter shows letter sets and lists combinations when the count is
          manageable.
        </div>
      </section>

      <section id="ntl-periodic" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Periodic table notation: atomic number to letters
        </h2>
        <p className="mt-3 text-muted-foreground">
          Atomic numbers map to chemical element symbols (1=H, 6=C, 26=Fe,
          79=Au). This is chemistry notation, not a secret alphabet cipher.
        </p>
        <div className={formulaBox}>
          <p>
            <code>1 6 8</code> → <strong>H C O</strong>
          </p>
        </div>
      </section>

      <section id="ntl-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use Numbers to Letters Converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your numerical sequence.</li>
          <li>Choose an encoding method.</li>
          <li>Configure letter case or separators when shown.</li>
          <li>Review the converted result (updates automatically).</li>
          <li>Copy or share your output.</li>
        </ol>
      </section>

      <section id="ntl-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...NTL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
