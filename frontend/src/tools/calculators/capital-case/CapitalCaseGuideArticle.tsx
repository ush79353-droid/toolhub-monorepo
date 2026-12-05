import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  convertToCamelCase,
  convertToCapitalCase,
  convertToSentenceCase,
} from './calculation';
import { CC_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const sample = 'welcome to omega calculators';
const capitalSample = convertToCapitalCase(sample);
const sentenceSample = convertToSentenceCase(
  'welcome to omega calculators. build your own calculator.'
);
const camelSample = convertToCamelCase('omega calculator tool');

export function CapitalCaseGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          A capital case converter turns ordinary text into Capital Case (also
          called a simple Title Case): the first letter of every word is
          capitalized. That makes headings, titles, and labels easier to scan.
          This tool also offers sentence case, UPPERCASE, lowercase, camelCase,
          PascalCase, snake_case, kebab-case, CONSTANT_CASE, and alternating
          case—always transforming from your original input.
        </p>
        <div className={calloutClass}>
          Example:{' '}
          <span className="font-mono">{sample}</span> →{' '}
          <span className="font-mono font-medium">{capitalSample}</span>
        </div>
      </section>

      <section id="cc-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the capital case converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter or paste text into the converter.</li>
          <li>The tool automatically returns Capital Case.</li>
          <li>
            Enable &quot;Choose a different case type&quot; for another style.
          </li>
          <li>Pick the desired case from the list.</li>
          <li>Review the converted result.</li>
          <li>Copy or share the result.</li>
        </ol>
        <div className={calloutClass}>
          Related converters (catalog):{' '}
          <Link
            href="/tools/sentence-case-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Sentence Case Converter
          </Link>
          {' · '}
          <Link
            href="/tools/title-case-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Title Case Converter
          </Link>
          {' · '}
          <Link
            href="/tools/lowercase-to-uppercase-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Lowercase to Uppercase
          </Link>
          .
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Quick samples</p>
          <p>
            Sentence: <span className="font-mono">{sentenceSample}</span>
          </p>
          <p>
            camelCase: <span className="font-mono">{camelSample}</span>
          </p>
        </div>
      </section>

      <section id="cc-vs-title" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Capital case vs. title case: What&apos;s the difference?
        </h2>
        <p className="mt-3 text-muted-foreground">
          People often use the terms interchangeably. In practice,{' '}
          <strong className="font-medium text-accent">Capital Case</strong>{' '}
          usually means a simple rule: capitalize every word (e.g.{' '}
          &quot;This Is A Capital Case Example.&quot;).{' '}
          <strong className="font-medium text-accent">Title Case</strong> often
          follows a style guide where short articles, conjunctions, or
          prepositions may stay lowercase (e.g. &quot;This Is a Title Case
          Example.&quot;). APA, Chicago, and other guides disagree on edge
          cases. This converter defaults to the simple Capital Case rule—it
          does not leave &quot;and&quot;, &quot;of&quot;, or &quot;the&quot;
          lowercase.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Word type</th>
                <th className="px-3 py-2 font-semibold">Example</th>
                <th className="px-3 py-2 font-semibold">APA</th>
                <th className="px-3 py-2 font-semibold">Chicago</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2">First / last words</td>
                <td className="px-3 py-2 font-mono">The / End</td>
                <td className="px-3 py-2">Capitalize</td>
                <td className="px-3 py-2">Capitalize</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Articles</td>
                <td className="px-3 py-2 font-mono">a, an, the</td>
                <td className="px-3 py-2">Lowercase*</td>
                <td className="px-3 py-2">Lowercase*</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">3-letter prepositions</td>
                <td className="px-3 py-2 font-mono">for, out</td>
                <td className="px-3 py-2">Lowercase*</td>
                <td className="px-3 py-2">Lowercase*</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">4-letter prepositions</td>
                <td className="px-3 py-2 font-mono">from, with</td>
                <td className="px-3 py-2">Capitalize†</td>
                <td className="px-3 py-2">Lowercase*</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">3-letter conjunctions</td>
                <td className="px-3 py-2 font-mono">and, but</td>
                <td className="px-3 py-2">Lowercase*</td>
                <td className="px-3 py-2">Lowercase*</td>
              </tr>
              <tr>
                <td className="px-3 py-2">4-letter conjunctions</td>
                <td className="px-3 py-2 font-mono">than, that</td>
                <td className="px-3 py-2">Capitalize†</td>
                <td className="px-3 py-2">Lowercase*</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          *Unless first or last word. †Illustrative APA-style title case
          tendency for longer minor words; always check the current style
          manual. Omega&apos;s Capital Case mode capitalizes every word.
        </p>
      </section>

      <section id="cc-evolution" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The evolution of capital case letters
        </h2>
        <p className="mt-3 text-muted-foreground">
          Classical Roman inscriptions used majuscule (capital) letterforms.
          Medieval scribes developed faster book hands; Carolingian minuscule
          standardized clearer lowercase shapes. Movable type and printing
          fixed distinct uppercase and lowercase sorts in the case drawers of
          compositors—hence the names. Modern typography and digital fonts
          preserve that dual alphabet; keyboards and software now apply
          capitalization rules automatically for sentences, titles, and code
          identifiers.
        </p>
        <h3 className="mt-6 text-base font-semibold text-accent">
          Uppercase vs. capital letter
        </h3>
        <p className="mt-2 text-muted-foreground">
          Capital letters are uppercase characters. &quot;Uppercase&quot;
          describes the glyph form; &quot;capitalization&quot; describes when
          writers choose that form—sentence starts, proper nouns, headings, or
          stylistic ALL CAPS. Use Capital Case for titles when every word
          should stand out; use sentence case for body prose.
        </p>
      </section>

      <section id="cc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
