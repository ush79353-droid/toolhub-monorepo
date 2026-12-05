import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { convertToGothic, convertToGothicBold } from './calculation';
import { GF_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const demo = convertToGothic('Hello World');
const demoBold = convertToGothicBold('Hello World');
const aRegular = convertToGothic('A');
const aBold = convertToGothicBold('A');

export function GothicFontGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Gothic Font Generator turns ordinary English letters into
          Gothic-, Old English–, and Fraktur-inspired Unicode characters you
          can copy into social bios, captions, usernames, and messages—without
          installing a special font file.
        </p>
      </section>

      <section id="gf-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our Gothic font generator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Type or paste text into the input field.</li>
          <li>Pick a Gothic style label (same Fraktur Unicode set).</li>
          <li>Enable Bold for bold Fraktur letters.</li>
          <li>Review the live output.</li>
          <li>Copy and paste into your app.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Example: <code>Hello World</code> → <strong>{demo}</strong>
          </p>
          <p>
            Bold: <strong>{demoBold}</strong>
          </p>
        </div>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/capital-case-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Capital Case Converter
          </Link>
          .
        </div>
      </section>

      <section id="gf-history" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The history of Gothic writing font: what is it and where does it come
          from?
        </h2>
        <p className="mt-3 text-muted-foreground">
          “Gothic” lettering in typography usually points to medieval European
          blackletter hands—Textura, Rotunda, Schwabacher, and later Fraktur—
          used in manuscripts and early printing. Those historical scripts are
          not the same as today’s Unicode Mathematical Fraktur characters,
          which are a modern digital approximation for decorative text.
        </p>
        <p className="mt-3 text-muted-foreground">
          Use this tool for Fraktur-looking Unicode, not as a facsimile of
          authentic medieval handwriting or a downloadable blackletter font.
        </p>
      </section>

      <section id="gf-how-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Gothic font copy and paste: How does a Gothic font generator work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The generator replaces Latin letters with Mathematical Fraktur code
          points (and bold Fraktur when Bold is on). It changes the characters
          themselves—not a CSS font-family—so paste targets that support those
          Unicode characters can display the look without a custom font install.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Spaces, line breaks, digits, punctuation, and emoji stay intact.</li>
          <li>Unsupported symbols are preserved unchanged.</li>
          <li>Conversion always starts from your original input.</li>
        </ul>
      </section>

      <section id="gf-when" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          When to use Gothic font, and when to avoid it?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Good fits: social bios, creative usernames, captions, invitations,
          posters, and decorative headings. Avoid for long articles, legal or
          medical text, forms, SEO body copy, and anything screen readers or
          search should parse as plain English.
        </p>
        <div className={calloutClass}>
          Plain: Hello World · Gothic: {demo} · Bold: {demoBold}
        </div>
        <div className={formulaBox}>
          Letter A → regular {aRegular} · bold {aBold}
        </div>
      </section>

      <section id="gf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...GF_FAQS]} />
        </div>
      </section>
    </article>
  );
}
