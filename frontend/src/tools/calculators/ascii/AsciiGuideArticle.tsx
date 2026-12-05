import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  ASCII_CONTROL_NAMES,
  buildAsciiReferenceTable,
  convertTextToBinary,
  convertTextToHex,
  decodeAsciiToText,
  encodeTextToAscii,
} from './calculation';
import { ASCII_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap =
  'mt-4 max-h-96 w-full overflow-auto rounded-xl border border-border';
const th =
  'sticky top-0 border-b border-border bg-muted/90 px-2 py-1.5 text-left text-xs font-semibold text-accent backdrop-blur';
const td =
  'border-b border-border/70 px-2 py-1 font-mono text-xs tabular-nums text-muted-foreground';

const fullTable = buildAsciiReferenceTable();
const controlRows = fullTable.filter((r) => r.decimal <= 31 || r.decimal === 127);
const printableRows = fullTable.filter(
  (r) => r.decimal >= 32 && r.decimal <= 126
);

const helloDec = encodeTextToAscii({
  text: 'HELLO',
  base: 'decimal',
  separator: 'space',
  hexCase: 'upper',
  hexPrefix: false,
  charset: 'ascii',
});
const abcBin = convertTextToBinary('ABC');
const helloHex = convertTextToHex('HELLO');
const worldDec = decodeAsciiToText({
  raw: '87 79 82 76 68',
  base: 'decimal',
  charset: 'ascii',
});
const hiThere = encodeTextToAscii({
  text: 'HI THERE',
  base: 'decimal',
  separator: 'space',
  hexCase: 'upper',
  hexPrefix: false,
  charset: 'ascii',
});

function AsciiTable({
  rows,
}: {
  rows: readonly {
    decimal: number;
    binary: string;
    octal: string;
    hex: string;
    character: string;
  }[];
}) {
  return (
    <div className={tableWrap}>
      <table className="w-full min-w-[32rem] border-collapse text-left">
        <thead>
          <tr>
            <th className={th}>Decimal</th>
            <th className={th}>Binary</th>
            <th className={th}>Octal</th>
            <th className={th}>Hex</th>
            <th className={th}>Character</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.decimal}
              className={i % 2 ? 'bg-muted/20' : 'bg-white'}
            >
              <td className={td}>{row.decimal}</td>
              <td className={td}>{row.binary}</td>
              <td className={td}>{row.octal}</td>
              <td className={td}>{row.hex}</td>
              <td className={td}>{row.character}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AsciiGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          ASCII (American Standard Code for Information Interchange) maps
          characters to numbers so computers can store and exchange text. This
          converter encodes text into decimal, binary, octal, or hexadecimal
          ASCII values and decodes those values back into readable text.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/base64-encoder-decoder"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Base64 Encoder &amp; Decoder
          </Link>
          {' · '}
          <Link
            href="/tools/ip-address-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            IP Address Converter
          </Link>
          {' · '}
          <Link
            href="/tools/bandwidth-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Calculator
          </Link>
          .
        </div>
      </section>

      <section id="ascii-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is ASCII?</h2>
        <p className="mt-3 text-muted-foreground">
          ASCII was standardized so teletypes and early computers could agree on
          which number meant which character. Standard ASCII uses 7 bits and
          defines 128 codes (0–127): control characters, the space, punctuation,
          digits, uppercase and lowercase Latin letters, and DEL.
        </p>
        <p className="mt-3 text-muted-foreground">
          Encoding turns each character into its code; decoding turns codes back
          into characters. The same code can be written in decimal (65), binary
          (01000001), octal (101), or hexadecimal (41)—all meaning “A”.
        </p>
        <div className={formulaBox}>
          <p className="font-semibold">Examples</p>
          <p>
            HELLO → decimal:{' '}
            {'error' in helloDec ? '—' : helloDec.output}
          </p>
          <p>ABC → binary: {abcBin}</p>
          <p>HELLO → hex: {helloHex}</p>
          <p>
            87 79 82 76 68 →{' '}
            {'error' in worldDec ? '—' : worldDec.text}
          </p>
        </div>
      </section>

      <section id="ascii-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          ASCII character reference table
        </h2>
        <p className="mt-3 text-muted-foreground">
          Complete standard ASCII map (0–127), generated from verified code
          points—not hand-typed guesses. Control names use conventional
          abbreviations; printable glyphs appear as themselves; space and
          newline are labeled.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Printable characters (32–126)
        </h3>
        <AsciiTable rows={printableRows} />
        <h3 className="mt-6 text-base font-semibold text-accent">
          Full 0–127 reference
        </h3>
        <AsciiTable rows={fullTable} />
      </section>

      <section id="ascii-extended" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Extended ASCII characters
        </h2>
        <p className="mt-3 text-muted-foreground">
          “Extended ASCII” is not one universal standard. Many 8-bit encodings
          (for example ISO-8859-1 / Latin-1) assign glyphs to bytes 128–255, but
          those assignments differ by code page. Unicode and UTF-8 cover far more
          scripts and should not be labeled as ASCII.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Standard ASCII:</strong> 0–127 only.
          </li>
          <li>
            <strong className="text-accent">Extended bytes:</strong> optional
            0–255 mode in this tool (ISO-8859-1-style code units)—explicitly
            labeled, not “classic ASCII”.
          </li>
          <li>
            <strong className="text-accent">Unicode / UTF-8:</strong> modern
            multilingual text; outside this converter’s standard ASCII path.
          </li>
        </ul>
        <div className={calloutClass}>
          Characters outside 0–127 are rejected in Standard ASCII mode with a
          clear error instead of silent corruption.
        </div>
      </section>

      <section id="ascii-control" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          ASCII control characters
        </h2>
        <p className="mt-3 text-muted-foreground">
          Codes 0–31 (and DEL 127) are control characters historically used for
          device signaling and text layout—NUL, TAB, LF (line feed), CR (carriage
          return), ESC, and others. They usually have no printable glyph.
        </p>
        <div className={formulaBox}>
          <p className="font-semibold">Common controls</p>
          <p>TAB = 9 · LF = 10 · CR = 13 · ESC = 27 · DEL = 127 · SPACE = 32</p>
          <p>
            Named set includes:{' '}
            {Object.entries(ASCII_CONTROL_NAMES)
              .map(([k, v]) => `${v}(${k})`)
              .join(', ')}
            .
          </p>
        </div>
        <AsciiTable rows={controlRows} />
      </section>

      <section id="ascii-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the ASCII Converter
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Encode text
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select Encode (text → ASCII).</li>
          <li>Enter the text (spaces and newlines are kept).</li>
          <li>Choose decimal, binary, octal, or hexadecimal output.</li>
          <li>Pick a separator (space, comma, or new line).</li>
          <li>Copy or share the result and character table.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Decode ASCII
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select Decode (ASCII → text).</li>
          <li>Choose the input number base.</li>
          <li>Paste values separated by spaces or commas.</li>
          <li>Read the reconstructed text and per-character table.</li>
        </ol>
        <div className={formulaBox}>
          <p className="font-semibold">Worked examples</p>
          <p>
            1. HELLO →{' '}
            {'error' in helloDec ? '—' : helloDec.output}
          </p>
          <p>2. ABC → binary {abcBin}</p>
          <p>3. HELLO → hex {helloHex}</p>
          <p>
            4. 87 79 82 76 68 →{' '}
            {'error' in worldDec ? '—' : worldDec.text}
          </p>
          <p>
            5. HI THERE →{' '}
            {'error' in hiThere ? '—' : hiThere.output} (32 = SPACE)
          </p>
        </div>
      </section>

      <section id="ascii-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ASCII_FAQS]} />
        </div>
      </section>
    </article>
  );
}
