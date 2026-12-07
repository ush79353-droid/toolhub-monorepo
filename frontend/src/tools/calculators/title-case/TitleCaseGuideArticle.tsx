import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { convertToStyledTitleCase, convertText } from './calculation';
import { TC_FAQS } from './content';
import type { TitleStyle } from './styles';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const RUNNING = 'working to walk with data in the modern world';

const STYLE_ROWS: readonly { style: TitleStyle; label: string }[] = [
  { style: 'ap', label: 'AP Style' },
  { style: 'apa', label: 'APA Style' },
  { style: 'chicago', label: 'Chicago Style' },
  { style: 'mla', label: 'MLA Style' },
  { style: 'custom', label: 'Custom Title Case' },
];

export function TitleCaseGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Titles and headlines need consistent capitalization. This converter
          turns typed or pasted text into title case under approximate AP, APA,
          Chicago, MLA, or custom rules—and also offers sentence case, lower
          case, UPPER CASE, and capitalize-each-word modes. Transformations run
          in your browser from the original input every time you type or change
          an option.
        </p>
        <div className={calloutClass}>
          Sample title case (APA):{' '}
          <span className="font-mono text-xs sm:text-sm">
            {convertToStyledTitleCase(RUNNING, 'apa')}
          </span>
        </div>
      </section>

      <section id="tc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is title case? Title case meaning
        </h2>
        <p className="mt-3 text-muted-foreground">
          Title case (headline-style capitalization) capitalizes the major words
          in a title—typically nouns, pronouns, verbs, adjectives, adverbs, and
          subordinating conjunctions—while leaving many short articles,
          coordinating conjunctions, and prepositions in lowercase. Writers use
          it for book titles, article headlines, slide decks, and UI headings
          because it signals a named work rather than ordinary prose.
        </p>
        <p className="mt-3 text-muted-foreground">
          Conventions differ. One publisher may capitalize every word of four or
          more letters; another may lowercase all prepositions regardless of
          length. That is why this tool exposes multiple style presets instead of
          a single “correct” algorithm.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
          <li className="font-mono text-sm text-accent">
            The Quick Brown Fox Jumps Over the Lazy Dog
          </li>
          <li className="font-mono text-sm text-accent">
            My Small Changes Can Improve Everyday Productivity
          </li>
          <li className="font-mono text-sm text-accent">
            Why Data Science Matters in Modern Decision-Making
          </li>
        </ul>
      </section>

      <section id="tc-vs-sentence" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Sentence case vs. title case
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Sentence case</strong> capitalizes the
          first word of a sentence (and usually proper nouns) while keeping most
          other words lowercase. It reads like ordinary writing and is common in
          UI copy, documentation, and many modern editorial sites.
        </p>
        <p className="mt-2 font-mono text-sm text-accent">
          Working to walk with data in the modern world.
        </p>
        <p className="mt-4 text-muted-foreground">
          <strong className="text-accent">Title case</strong> capitalizes major
          words throughout the heading according to a style guide:
        </p>
        <p className="mt-2 font-mono text-sm text-accent">
          {convertToStyledTitleCase(RUNNING, 'apa')}
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Use case</th>
                <th className="px-3 py-2 font-semibold">Often prefers</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2">News headlines / media</td>
                <td className="px-3 py-2">AP-like title case or sentence case</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Academic paper titles</td>
                <td className="px-3 py-2">APA / MLA / Chicago title case</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Blog posts &amp; docs</td>
                <td className="px-3 py-2">House title case or sentence case</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Emails &amp; body prose</td>
                <td className="px-3 py-2">Sentence case</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="tc-styles" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Rules for title case and popular style guide
        </h2>
        <p className="mt-3 text-muted-foreground">
          Each preset uses its own minor-word list and length rules. These are
          practical approximations for drafting—not a replacement for the
          Associated Press Stylebook, APA Publication Manual, Chicago Manual of
          Style, or MLA Handbook.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Style</th>
                <th className="px-3 py-2 font-semibold">General convention</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-medium text-accent">AP</td>
                <td className="px-3 py-2">News and media capitalization</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-medium text-accent">APA</td>
                <td className="px-3 py-2">Academic title capitalization</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-medium text-accent">Chicago</td>
                <td className="px-3 py-2">Book and editorial capitalization</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-medium text-accent">MLA</td>
                <td className="px-3 py-2">Academic and literary capitalization</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-medium text-accent">Custom</td>
                <td className="px-3 py-2">User-oriented short-minor defaults</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Short words:</strong> articles and
            short conjunctions are usually lowercase mid-title.
          </li>
          <li>
            <strong className="text-accent">Prepositions:</strong> Chicago/MLA
            often lowercase them; APA capitalizes those with four or more
            letters.
          </li>
          <li>
            <strong className="text-accent">First &amp; last words:</strong>{' '}
            capitalized in every preset.
          </li>
          <li>
            <strong className="text-accent">Subtitles:</strong> the first word
            after a colon or dash is capitalized.
          </li>
          <li>
            <strong className="text-accent">Hyphens:</strong> each segment is
            evaluated (e.g. Decision-Making).
          </li>
        </ul>
        <div className={tipClass}>
          Proper nouns and acronyms are not auto-detected. Restore NASA, iPhone,
          or personal names by hand after conversion.
        </div>
      </section>

      <section id="tc-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">A running example</h2>
        <p className="mt-3 text-muted-foreground">
          Original sentence:{' '}
          <span className="font-mono text-sm text-accent">{RUNNING}</span>
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Style</th>
                <th className="px-3 py-2 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {STYLE_ROWS.map(({ style, label }) => (
                <tr key={style} className="border-b border-border">
                  <td className="px-3 py-2 font-medium text-accent">{label}</td>
                  <td className="px-3 py-2 font-mono text-xs sm:text-sm">
                    {convertToStyledTitleCase(RUNNING, style)}
                  </td>
                </tr>
              ))}
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-medium text-accent">
                  NYT-style example
                </td>
                <td className="px-3 py-2 font-mono text-xs sm:text-sm">
                  {convertToStyledTitleCase(RUNNING, 'ap')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          Notice APA capitalizes <span className="font-mono">With</span> (four
          letters) while AP/Chicago/MLA leave mid-title{' '}
          <span className="font-mono">with</span> lowercase under this tool’s
          preposition lists.
        </p>
        <div className={calloutClass}>
          Related tools:{' '}
          <Link
            href="/tools/sentence-case-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Sentence Case Converter
          </Link>
          {' · '}
          <Link
            href="/tools/small-caps-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Small Caps Generator
          </Link>
          {' · '}
          <Link
            href="/tools/capital-case-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Capital Case Converter
          </Link>
        </div>
      </section>

      <section id="tc-how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use title case converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter or paste your text in the input box.</li>
          <li>Choose a capitalization style (AP, APA, Chicago, MLA, or Custom).</li>
          <li>Select the desired case type (title, sentence, lower, UPPER, or each word).</li>
          <li>Review the converted output and counts.</li>
          <li>Copy or share the result.</li>
          <li>Use Reload or Clear to reset the calculator.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          You can switch styles without retyping—the engine always transforms
          from your original input. Example lower/upper checks:{' '}
          <span className="font-mono text-xs sm:text-sm">
            {convertText('HELLO WORLD', 'lower', 'ap')}
          </span>
          {' / '}
          <span className="font-mono text-xs sm:text-sm">
            {convertText('hello world', 'upper', 'ap')}
          </span>
          .
        </p>
      </section>

      <section id="tc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...TC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
