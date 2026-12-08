import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { ASCII_LOWER, ASCII_UPPER, T2H_FAQS } from './content';

const related = [
  { slug: 'hex-to-text-converter', label: 'Hex-to-Text Converter' },
  { slug: 'ascii-converter', label: 'ASCII Converter' },
  { slug: 'binary-converter', label: 'Binary Converter' },
  { slug: 'binary-to-text-converter', label: 'Binary to Text Converter' },
  { slug: 'text-to-binary-converter', label: 'Text to Binary Converter' },
] as const;

const examples = [
  { text: 'Hello', hex: '48 65 6C 6C 6F' },
  { text: 'A', hex: '41' },
  { text: 'ABC', hex: '41 42 43' },
  { text: 'Hi!', hex: '48 69 21' },
  { text: 'é', hex: 'C3 A9' },
  { text: '€', hex: 'E2 82 AC' },
] as const;

export function TextToHexGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="t2h-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Use This Text-to-Hexadecimal Converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Enter or paste the text (spaces and line breaks are kept).</li>
          <li>Select a character encoding.</li>
          <li>Choose a hexadecimal separator.</li>
          <li>Review the live hexadecimal output.</li>
          <li>Copy the result when ready.</li>
        </ol>
      </section>

      <section id="t2h-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is Hexadecimal?
        </h2>
        <p className="mt-3">
          Hexadecimal is base 16: digits 0–9 and letters A–F. One hex digit is
          four bits; two digits make one byte. Example: decimal 72 → hex{' '}
          <span className="font-mono">48</span>.
        </p>
      </section>

      <section id="t2h-work" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How Does Text-to-Hexadecimal Conversion Work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Encode the text with the selected character encoding.</li>
          <li>Obtain the resulting byte sequence.</li>
          <li>Write each byte as two uppercase hex digits.</li>
          <li>Join those pairs with the selected separator.</li>
        </ol>
      </section>

      <section id="t2h-enc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Character Encoding
        </h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[24rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left">
                <th className="px-3 py-2">Encoding</th>
                <th className="px-3 py-2">General characteristics</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/70">
                <td className="px-3 py-2 font-medium">UTF-8</td>
                <td className="px-3 py-2">Variable-length Unicode encoding</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="px-3 py-2 font-medium">UTF-16</td>
                <td className="px-3 py-2">
                  Unicode with 16-bit code units (LE here, no BOM)
                </td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="px-3 py-2 font-medium">UTF-16LE</td>
                <td className="px-3 py-2">UTF-16 little-endian byte order</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="px-3 py-2 font-medium">UTF-16BE</td>
                <td className="px-3 py-2">UTF-16 big-endian byte order</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium">Windows-1252</td>
                <td className="px-3 py-2">
                  Legacy Western European single-byte encoding
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="t2h-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of Text-to-Hexadecimal Conversion
        </h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left">
                <th className="px-3 py-2">Text</th>
                <th className="px-3 py-2">UTF-8 hexadecimal</th>
              </tr>
            </thead>
            <tbody>
              {examples.map((row) => (
                <tr key={row.text} className="border-b border-border/70">
                  <td className="px-3 py-2">{row.text}</td>
                  <td className="px-3 py-2 font-mono">{row.hex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Non-ASCII characters often need more than one UTF-8 byte, so you see
          multiple hex pairs.
        </p>
      </section>

      <section id="t2h-manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Convert Text to Hex Manually
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Choose the encoding (e.g. UTF-8).</li>
          <li>Encode “Hi” → bytes 72, 105.</li>
          <li>Convert to hex → 48, 69.</li>
          <li>Join with spaces → <span className="font-mono">48 69</span>.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="t2h-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Hexadecimal Character Reference
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          ASCII / UTF-8 values for English letters.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <AsciiTable title="Uppercase A–Z" rows={ASCII_UPPER} />
          <AsciiTable title="Lowercase a–z" rows={ASCII_LOWER} />
        </div>
      </section>

      <section id="t2h-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...T2H_FAQS]} />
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
                className="font-medium text-primary underline-offset-2 hover:underline"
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

function AsciiTable({
  title,
  rows,
}: {
  title: string;
  rows: readonly { ch: string; hex: string }[];
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-sm">
        <caption className="border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent">
          {title}
        </caption>
        <thead>
          <tr className="border-b border-border text-left text-xs">
            <th className="px-3 py-1.5">Character</th>
            <th className="px-3 py-1.5">Hex</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.ch} className="border-b border-border/60">
              <td className="px-3 py-1">{row.ch}</td>
              <td className="px-3 py-1 font-mono">{row.hex}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
