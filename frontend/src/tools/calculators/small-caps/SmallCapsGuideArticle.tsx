import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { convertToSmallCaps } from './calculation';
import { SMC_FAQS } from './content';
import { SMALL_CAPS_ALPHABET } from './types';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const sample = 'OMEGA CALCULATORS';
const sampleOut = convertToSmallCaps(sample);

export function SmallCapsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Small Caps Generator turns ordinary Latin letters into Unicode
          small capital characters you can copy into social posts, bios,
          usernames, messages, and headings. Conversion happens instantly in
          your browser—no special font file and no backend round-trip.
        </p>
        <div className={calloutClass}>
          Example:{' '}
          <span className="font-mono text-xs sm:text-sm">{sample}</span>
          {' → '}
          <span className="font-mono text-xs font-medium sm:text-sm">
            {sampleOut}
          </span>
        </div>
      </section>

      <section id="smc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a small caps font?
        </h2>
        <p className="mt-3 text-muted-foreground">
          In typography, small caps are capital-letter shapes drawn at roughly
          the height of lowercase letters. They look calmer than full uppercase
          while staying more formal than plain lowercase. Designers often use
          true small caps from an OpenType font feature (a specially drawn
          glyph set).
        </p>
        <p className="mt-3 text-muted-foreground">
          This generator uses{' '}
          <strong className="font-medium text-accent">
            Unicode small capital characters
          </strong>
          —distinct code points such as ᴀ, ʙ, and ᴄ—rather than CSS{' '}
          <span className="font-mono">text-transform</span> or a font’s smcp
          feature. That means the stylish look travels when you paste the text
          elsewhere, but it is not identical to every typeface’s designed small
          caps, and not every Latin letter has a perfect match (x remains
          lowercase Latin x).
        </p>
        <div className={calloutClass}>
          Some apps and fonts may not include every Unicode small-capital
          glyph. If a letter looks missing or substituted, the reader’s font
          lacks that character—not a clipboard encoding error.
        </div>
      </section>

      <section id="smc-uses" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The use of small capital fonts
        </h2>
        <p className="mt-3 text-muted-foreground">
          People reach for small caps for acronyms and initialisms, stylized
          names and titles, gentle emphasis without shouting in ALL CAPS,
          chapter openings, social captions and bios, decorative usernames, and
          creative digital messages. Unicode small caps can look different
          across phones, desktops, and apps because each environment picks its
          own fallback fonts.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Social media captions and profile bios</li>
          <li>Usernames and decorative display text</li>
          <li>Headings and short callouts in informal layouts</li>
          <li>Messages where a quieter “capital” look fits the tone</li>
        </ul>
        <div className={tipClass}>
          <p className="font-semibold">Tip</p>
          <p className="mt-1">
            Need sentence case or Capital Case first? Try the{' '}
            <Link
              href="/tools/sentence-case-converter"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Sentence Case Converter
            </Link>{' '}
            or{' '}
            <Link
              href="/tools/capital-case-converter"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Capital Case Converter
            </Link>
            , then paste into this generator for the small-caps finish.
          </p>
        </div>
      </section>

      <section id="smc-list" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Small caps list</h2>
        <p className="mt-3 text-muted-foreground">
          Omega&apos;s tiny caps generator supports all basic letters from the
          Latin alphabet. Here is the table containing all of them for a simple
          small-caps font copy and paste.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[16rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Regular letter</th>
                <th className="px-3 py-2 font-semibold">Small caps letter</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {SMALL_CAPS_ALPHABET.map((row) => (
                <tr key={row.regular} className="border-b border-border">
                  <td className="px-3 py-2 font-mono">{row.regular}</td>
                  <td className="px-3 py-2 font-mono text-accent">
                    {row.smallCaps}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="smc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...SMC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
