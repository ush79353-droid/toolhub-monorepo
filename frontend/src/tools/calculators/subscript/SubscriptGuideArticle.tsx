import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { convertToSubscript, convertToSuperscript } from './calculation';
import { SUB_FAQS } from './content';
import { SUBSCRIPT_DIGITS, SUBSCRIPT_LETTERS } from './mappings';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

const h2o = convertToSubscript('H2O');
const co2 = convertToSubscript('CO2');
const x2 = convertToSuperscript('x2');

export function SubscriptGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Subscript Generator converts supported characters into Unicode
          subscript forms for formulas, chemistry, and indexed math. A
          complementary Superscript section produces raised characters for
          exponents. Conversion runs in your browser with verified code points
          only.
        </p>
        <div className={calloutClass}>
          Examples: H2O →{' '}
          <span className="font-mono">{h2o}</span>
          {' · '}
          CO2 → <span className="font-mono">{co2}</span>
          {' · '}
          x2 → <span className="font-mono">{x2}</span>
        </div>
      </section>

      <section id="sub-def" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Definition of subscript: What is a subscript?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A subscript sits slightly below the normal text baseline and is often
          drawn smaller. Unicode represents many subscripts as dedicated
          characters (for example ₂ or ₙ), so they can be copied into plain-text
          fields.
        </p>
        <p className="mt-3 text-muted-foreground">
          Subscripts appear in chemical formulas, mathematical equations,
          scientific notation, physics, technical documentation, and indexed
          expressions. Compare regular “H2O” with “{h2o}”.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <span className="font-mono">{h2o}</span> — water
          </li>
          <li>
            <span className="font-mono">{co2}</span> — carbon dioxide
          </li>
          <li>
            <span className="font-mono">{convertToSubscript('x1')}</span> —
            indexed variable
          </li>
          <li>
            <span className="font-mono">{convertToSubscript('an')}</span> —
            sequence term aₙ style
          </li>
        </ul>
      </section>

      <section id="sub-opposite" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the opposite of a subscript?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Superscript characters sit above the baseline—common for exponents and
          ordinals. Expand the Superscript generator on this page, or use related
          Omega text tools.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Feature</th>
                <th className="px-3 py-2 font-semibold">Subscript</th>
                <th className="px-3 py-2 font-semibold">Superscript</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2">Position</td>
                <td className="px-3 py-2">Below baseline</td>
                <td className="px-3 py-2">Above baseline</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Example</td>
                <td className="px-3 py-2 font-mono">{h2o}</td>
                <td className="px-3 py-2 font-mono">{x2}</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Common use</td>
                <td className="px-3 py-2">Chemical formulas</td>
                <td className="px-3 py-2">Exponents</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Appearance</td>
                <td className="px-3 py-2">Smaller and lowered</td>
                <td className="px-3 py-2">Smaller and raised</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/small-text-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Small Text Generator
          </Link>{' '}
          (all three styles) · standalone Superscript Generator catalog row may
          still be undeveloped.
        </div>
      </section>

      <section id="sub-unavailable" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why are some characters unavailable in subscript?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Unicode coverage for subscript letters is incomplete. Font styling in
          Word or Docs can lower any letter visually, but that styling is not the
          same as embedding a Unicode subscript character. A plain-text generator
          can only emit code points that exist.
        </p>
        <p className="mt-3 text-muted-foreground">
          Two ways to produce subscript looks: (1) native formatting in an
          editor, or (2) Unicode characters as in this tool. Unsupported input
          such as “b” or “Q” stays unchanged here—never swapped for an unrelated
          glyph.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[14rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Supported</th>
                <th className="px-3 py-2 font-semibold">Subscript</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[...SUBSCRIPT_DIGITS, ...SUBSCRIPT_LETTERS].map((row) => (
                <tr key={row.regular} className="border-b border-border">
                  <td className="px-3 py-2 font-mono">{row.regular}</td>
                  <td className="px-3 py-2 font-mono text-accent">
                    {row.mapped}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="sub-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our subscript generator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter or paste your text into the input field.</li>
          <li>Watch the text convert automatically.</li>
          <li>Review the generated subscript output.</li>
          <li>
            Expand the Superscript Generator if you need raised characters.
          </li>
          <li>Copy the required result.</li>
          <li>
            Paste the result into your document, website, or application.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Some applications may display Unicode characters differently. Preview
          before publishing.
        </p>
      </section>

      <section id="sub-when" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          When to use subscript
        </h2>
        <h3 className="mt-4 text-lg font-semibold text-accent">
          Chemistry, physics, and mathematics
        </h3>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <span className="font-mono">{h2o}</span> — water
          </li>
          <li>
            <span className="font-mono">{co2}</span> — carbon dioxide
          </li>
          <li>
            <span className="font-mono">{convertToSubscript('O2')}</span> —
            oxygen molecule
          </li>
          <li>
            <span className="font-mono">
              {convertToSubscript('x1')} and {convertToSubscript('x2')}
            </span>{' '}
            — mathematical variables
          </li>
          <li>
            <span className="font-mono">{convertToSubscript('an')}</span> —
            indexed notation
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Subscripts distinguish elements, isotopes, and indexed quantities in
          scientific writing and technical documents.
        </p>
        <h3 className="mt-4 text-lg font-semibold text-accent">Music theory</h3>
        <p className="mt-2 text-muted-foreground">
          Some specialized music and technical contexts use lowered index-like
          notation. Not every music notation system uses Unicode subscripts;
          prefer your score editor’s native tools when engraving.
        </p>
      </section>

      <section id="sub-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...SUB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
