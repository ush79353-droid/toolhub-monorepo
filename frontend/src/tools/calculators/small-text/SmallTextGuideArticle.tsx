import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  convertToSmallCaps,
  convertToSubscript,
  convertToSuperscript,
} from './calculation';
import { ST_FAQS } from './content';
import {
  SMALL_CAPS_ALPHABET,
  SUBSCRIPT_DIGITS,
  SUBSCRIPT_LETTERS,
  SUPERSCRIPT_CAPITALS,
  SUPERSCRIPT_DIGITS,
  SUPERSCRIPT_SMALL,
} from './mappings';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

function CharTable({
  rows,
}: {
  rows: readonly { regular: string; mapped: string }[];
}) {
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-white">
      <table className="w-full min-w-[14rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40">
            <th className="px-3 py-2 font-semibold">Regular</th>
            <th className="px-3 py-2 font-semibold">Unicode</th>
          </tr>
        </thead>
        <tbody className="text-muted-foreground">
          {rows.map((row) => (
            <tr key={row.regular} className="border-b border-border">
              <td className="px-3 py-2 font-mono">{row.regular}</td>
              <td className="px-3 py-2 font-mono text-accent">{row.mapped}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const helloCaps = convertToSmallCaps('Hello World');
const helloSuper = convertToSuperscript('Hello 123');
const h2o = convertToSubscript('H2O');

export function SmallTextGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Small Text Generator turns ordinary Latin text into three Unicode
          styles at once: small capitals, superscripts, and subscripts. Paste
          the result into social posts, bios, formulas, or decorative messages.
          Conversion runs in your browser with verified code points only.
        </p>
        <div className={calloutClass}>
          Examples:{' '}
          <span className="font-mono text-xs sm:text-sm">{helloCaps}</span>
          {' · '}
          <span className="font-mono text-xs sm:text-sm">{helloSuper}</span>
          {' · '}
          <span className="font-mono text-xs sm:text-sm">{h2o}</span>
        </div>
      </section>

      <section id="st-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a small text font?
        </h2>
        <p className="mt-3 text-muted-foreground">
          “Small text” here means Unicode characters that look smaller or
          raised/lowered—not a CSS font-size change. The generator substitutes
          code points:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="font-medium text-accent">Small capitals</strong>{' '}
            — short capital-shaped letters (e.g. ʜᴇʟʟᴏ).
          </li>
          <li>
            <strong className="font-medium text-accent">Superscripts</strong> —
            raised forms for exponents and decoration (e.g. ᴴᵉˡˡᵒ ¹²³).
          </li>
          <li>
            <strong className="font-medium text-accent">Subscripts</strong> —
            lowered forms for indices (e.g. H₂O).
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Unicode does not provide every Latin letter in every style. Missing
          mappings stay as typed. Fonts and platforms may also lack glyphs for
          characters that do exist in Unicode.
        </p>
        <div className={calloutClass}>
          These substitutions are not OpenType “true” small caps or browser
          font scaling. They travel with the text when you copy and paste.
        </div>
      </section>

      <section id="st-copy" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Small text to copy and paste
        </h2>
        <p className="mt-3 text-muted-foreground">
          Generate a style below (or with the live converter), then copy into
          any app that accepts Unicode. Tables list only verified mappings used
          by this tool.
        </p>

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Small capitals
        </h3>
        <p className="mt-2 text-muted-foreground">
          Example: Hello World → {helloCaps}
        </p>
        <CharTable
          rows={SMALL_CAPS_ALPHABET.map((r) => ({
            regular: r.regular,
            mapped: r.smallCaps,
          }))}
        />

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Small superscript letters
        </h3>
        <CharTable rows={SUPERSCRIPT_SMALL} />

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Capital superscript letters
        </h3>
        <CharTable rows={SUPERSCRIPT_CAPITALS} />

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Superscript digits and math symbols
        </h3>
        <CharTable rows={SUPERSCRIPT_DIGITS} />

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Small subscript letters
        </h3>
        <CharTable rows={SUBSCRIPT_LETTERS} />

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Subscript digits and math symbols
        </h3>
        <CharTable rows={SUBSCRIPT_DIGITS} />

        <div className={tipClass}>
          <p className="font-semibold">Tip</p>
          <p className="mt-1">
            Prefer only small capitals? Use the dedicated{' '}
            <Link
              href="/tools/small-caps-generator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Small Caps Generator
            </Link>
            . Standalone superscript and subscript catalog tools may arrive
            later; this generator already covers all three styles.
          </p>
        </div>
      </section>

      <section id="st-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use small text generator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Type any text into the input field.</li>
          <li>
            The generator automatically creates three different text styles.
          </li>
          <li>
            Review the small capitals, superscript, and subscript results.
          </li>
          <li>Select the desired output.</li>
          <li>Click the corresponding copy button.</li>
          <li>Paste the converted text into your preferred application.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Unsupported characters remain unchanged. No submit button is
          required—outputs update as you type.
        </p>
      </section>

      <section id="st-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...ST_FAQS]} />
        </div>
      </section>
    </article>
  );
}
