import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { convertToSentenceCase } from './calculation';
import { SC_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const sampleAllCaps =
  'THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG. THIS IS AN EXAMPLE.';
const defaultSample = convertToSentenceCase(sampleAllCaps, false);
const everySample = convertToSentenceCase(sampleAllCaps, true);

export function SentenceCaseGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Sentence case is the everyday capitalization of English prose: start
          with a capital letter, then continue in lowercase except where proper
          nouns, acronyms, or style rules say otherwise. This converter turns
          typed or pasted text into sentence case instantly in your browser—with
          an optional mode that capitalizes the first letter of every sentence.
        </p>
        <div className={calloutClass}>
          Example (default):{' '}
          <span className="font-mono text-xs sm:text-sm">{sampleAllCaps}</span>
          {' → '}
          <span className="font-mono text-xs font-medium sm:text-sm">
            {defaultSample}
          </span>
        </div>
      </section>

      <section id="sc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is sentence case?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Sentence case capitalizes the first letter of a sentence and leaves
          most remaining words lowercase. Editors still capitalize proper nouns
          (London, NASA, iPhone when branded that way) and sentence-initial
          words after terminal punctuation. It differs from title case, which
          capitalizes major words in a heading, and from all-caps or all-lowercase
          styles that ignore sentence structure.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Capitalization style</th>
                <th className="px-3 py-2 font-semibold">Example</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2">Sentence case</td>
                <td className="px-3 py-2 font-mono text-xs sm:text-sm">
                  The quick brown fox jumps over the lazy dog
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Title case</td>
                <td className="px-3 py-2 font-mono text-xs sm:text-sm">
                  The Quick Brown Fox Jumps Over The Lazy Dog
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">All caps</td>
                <td className="px-3 py-2 font-mono text-xs sm:text-sm">
                  THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Lowercase</td>
                <td className="px-3 py-2 font-mono text-xs sm:text-sm">
                  the quick brown fox jumps over the lazy dog
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          With every-sentence mode enabled, the same all-caps sample becomes:{' '}
          <span className="font-mono text-xs font-medium sm:text-sm">
            {everySample}
          </span>
        </div>
      </section>

      <section id="sc-accessibility" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What does sentence case mean for accessibility?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Readable capitalization helps everyone—especially people scanning
          quickly, reading on small screens, or using assistive technology.
          Large blocks of uppercase text are harder to parse and are often
          announced character-by-character or with unnatural emphasis by screen
          readers. Sentence case in body copy and many headings keeps the shape
          of words familiar, which improves recognition and reduces cognitive
          load.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Prefer sentence case for long paragraphs and instructional text.
          </li>
          <li>
            Use consistent heading levels so navigation and table-of-contents
            tools stay predictable.
          </li>
          <li>
            Avoid shouting in all caps for emphasis; use typography or wording
            instead.
          </li>
        </ul>
        <div className={tipClass}>
          <p className="font-semibold">Accessibility tip</p>
          <p className="mt-1">
            If a design needs a visual uppercase look, consider CSS{' '}
            <span className="font-mono">text-transform: uppercase</span> on
            underlying sentence-case text so the document language stays natural
            for copy/paste and assistive tech—then verify with your design
            system.
          </p>
        </div>
      </section>

      <section id="sc-professional" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to convert sentence case for professional styles
        </h2>
        <p className="mt-3 text-muted-foreground">
          Sentence case appears in website headings, blog posts, emails, product
          descriptions, academic abstracts, business reports, and many software
          interfaces. Automated conversion is a fast first pass for ALL CAPS
          paste jobs, but professional publishing still expects correct proper
          nouns, brand capitalization, and abbreviations.
        </p>
        <p className="mt-3 text-muted-foreground">
          Style guides (APA, Chicago, house manuals) may prefer sentence case or
          title case for titles. This tool implements a deterministic English
          rule set—it is not a substitute for editorial judgment. After
          converting, restore names, acronyms (NASA, HTML), and specialist terms
          as your guide requires.
        </p>
        <div className={calloutClass}>
          Related converters:{' '}
          <Link
            href="/tools/capital-case-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Capital Case Converter
          </Link>
          {' · '}
          <Link
            href="/tools/lowercase-to-uppercase-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Lowercase to Uppercase
          </Link>
          {' · '}
          <Link
            href="/tools/uppercase-to-lowercase-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Uppercase to Lowercase
          </Link>
          {' · '}
          <Link
            href="/tools/mirror-text-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Mirror Text Generator
          </Link>
          .
        </div>
      </section>

      <section id="sc-how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our sentence case generator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Write or paste your text into the converter field.</li>
          <li>
            The tool automatically converts the text into sentence case (first
            letter of the whole text).
          </li>
          <li>
            Enable &quot;Choose a different case type&quot; to capitalize every
            detected sentence.
          </li>
          <li>Review the converted result—restore proper nouns if needed.</li>
          <li>Copy or share your converted text.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Everything runs locally in the browser. No submit button is required;
          output updates as you type, paste, or toggle the checkbox.
        </p>
      </section>

      <section id="sc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...SC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
