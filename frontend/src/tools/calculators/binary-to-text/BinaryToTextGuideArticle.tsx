import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { binaryToDecimal, convertBinaryToText } from './calculation';
import { BTT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const hi = convertBinaryToText('01001000 01101001', 'utf-8');
const hiText = 'error' in hi ? 'Hi' : hi.text;
const hDec = binaryToDecimal('01001000');

export function BinaryToTextGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Computers store text as sequences of bits. A binary-to-text converter
          groups those bits into bytes and interprets them with a character
          encoding such as UTF-8. Without the right encoding, the same bytes can
          look like different characters—or fail to decode at all.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/ascii-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            ASCII Converter
          </Link>
          {' · '}
          <Link
            href="/tools/base64-encoder-decoder"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Base64 Encoder &amp; Decoder
          </Link>
          .
        </div>
      </section>

      <section id="btt-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this binary-to-text converter — Switch from binary to
          letters
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Paste or type your binary code (digits 0 and 1 only).</li>
          <li>
            Separate bytes with spaces or line breaks, or enter a continuous
            string whose length is a multiple of 8.
          </li>
          <li>Select character encoding (default UTF-8 Unicode).</li>
          <li>Read the converted text in the result field.</li>
          <li>Copy or share the result as needed.</li>
        </ol>
        <div className={formulaBox}>
          <p className="font-semibold">Example</p>
          <p className="font-mono">01001000 01101001</p>
          <p>
            Result ({hiText}) — UTF-8 / ASCII letters H and i.
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          UTF-8 remains ASCII-compatible for English letters while also
          supporting multilingual Unicode text and emoji when the byte sequence
          is valid.
        </p>
      </section>

      <section id="btt-bits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Binary representation explanation
        </h2>
        <p className="mt-3 text-muted-foreground">
          Each bit position is a power of two, counted from the right starting
          at 2⁰.
        </p>
        <div className={formulaBox}>
          <p className="font-semibold">Byte 01001000</p>
          <p>0×128 + 1×64 + 0×32 + 0×16 + 1×8 + 0×4 + 0×2 + 0×1</p>
          <p>
            = {hDec} decimal → ASCII/UTF-8 character “H”
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Multi-byte UTF-8 characters use several consecutive bytes (for
          example C3 A9 → é). Decoding must read those bytes as one sequence,
          not as independent Latin letters.
        </p>
      </section>

      <section id="btt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BTT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
