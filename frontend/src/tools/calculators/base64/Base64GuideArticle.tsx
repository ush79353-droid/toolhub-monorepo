import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { encodeBase64 } from './calculation';
import { B64_FAQS, BASE64_ALPHABET_ROWS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

export function Base64GuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Base64 encoding turns binary data into a printable ASCII string so it
          can travel through text-only channels. Decoding restores the original
          bytes (shown here as UTF-8 text). Base64 is a representation format—it
          is not encryption, authentication, or confidentiality.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/bandwidth-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/ip-subnet-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            IP Subnet Calculator
          </Link>
          .
        </div>
      </section>

      <section id="b64-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is Base64?</h2>
        <p className="mt-3 text-muted-foreground">
          Base64 represents binary using a 64-character alphabet: A–Z, a–z,
          0–9, +, and /. The equals sign (=) pads incomplete final groups.
          Common uses include email attachments, data URLs, and embedding small
          binary payloads in JSON or config files. Encoding does not hide data
          from anyone who can decode it.
        </p>
      </section>

      <section id="b64-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does Base64 encoding work in practice?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Convert the input text into UTF-8 bytes.</li>
          <li>Write each byte as eight bits.</li>
          <li>Regroup the bit stream into six-bit chunks.</li>
          <li>Map each six-bit value (0–63) to a Base64 character.</li>
          <li>Add = padding when the last group is incomplete.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Each Base64 character represents six bits. Three input bytes (24 bits)
          become four Base64 characters.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[22rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Value</th>
                <th className={th}>Char</th>
                <th className={th}>Value</th>
                <th className={th}>Char</th>
              </tr>
            </thead>
            <tbody>
              {BASE64_ALPHABET_ROWS.map((row) => (
                <tr key={row.left}>
                  <td className={td}>{row.left}</td>
                  <td className={td}>{row.leftChar}</td>
                  <td className={td}>{row.right}</td>
                  <td className={td}>{row.rightChar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="b64-padding" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What about padding?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Input is processed in three-byte groups that produce four Base64
          characters. When one or two bytes remain, the encoder still emits a
          four-character group and fills the unused slots with = so decoders
          know the original length.
        </p>
        <div className={formulaBox}>
          <p>
            <code>M</code> → <code>{encodeBase64('M')}</code> (one byte → two
            chars + <code>==</code>)
          </p>
          <p>
            <code>Ma</code> → <code>{encodeBase64('Ma')}</code> (two bytes →
            three chars + <code>=</code>)
          </p>
          <p>
            <code>Man</code> → <code>{encodeBase64('Man')}</code> (three bytes →
            four chars, no padding)
          </p>
        </div>
      </section>

      <section id="b64-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use Base64 encoder and Base64 decoder
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          As a Base64 encoder
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select Encode mode.</li>
          <li>Type or paste text into the input field.</li>
          <li>Read the generated Base64 output (updates as you type).</li>
          <li>Copy the encoded result.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          As a Base64 decoder
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select Decode mode.</li>
          <li>Paste a valid Base64 string.</li>
          <li>Read the decoded UTF-8 text.</li>
          <li>Copy the decoded result.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Encoding and decoding run locally in your browser. Sensitive data is
          not protected merely because it is Base64-encoded.
        </p>
      </section>

      <section id="b64-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...B64_FAQS]} />
        </div>
      </section>
    </article>
  );
}
