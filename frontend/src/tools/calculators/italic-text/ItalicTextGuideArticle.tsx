import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ITALIC_TEXT_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function ItalicTextGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is an Italic Text Generator?
      </h2>
      <p className={p}>
        A free Omega Calculators tool that turns ordinary Latin letters into
        copyable Unicode mathematical italic and script characters. It does not
        apply CSS italics—each letter becomes a different Unicode character you
        can paste into compatible apps.
      </p>

      <h2 id="how-works" className={h2}>
        How Does the Italic Text Generator Work?
      </h2>
      <p className={p}>
        As you type, the engine walks Unicode code points and maps supported
        A–Z/a–z characters through style tables (including known exceptions such
        as mathematical italic ℎ). Spaces, punctuation, digits, emoji, and other
        scripts stay unchanged. Results update live in your browser.
      </p>

      <h2 id="unicode-italic" className={h2}>
        What Is Unicode Italic Text?
      </h2>
      <p className={p}>
        Unicode Mathematical Alphanumeric Symbols include slanted “italic”
        letterforms intended for mathematics. Social media users often reuse
        them as decorative text. They are not the same as selecting italic in a
        word processor.
      </p>

      <h2 id="how-to" className={h2}>
        How to Make Text Italic Online
      </h2>
      <ul className={ul}>
        <li>Enter or paste your text in the box.</li>
        <li>Review the generated Unicode styles.</li>
        <li>Copy one style—or copy all styles at once.</li>
        <li>Paste into a compatible application and check the preview.</li>
      </ul>

      <h2 id="types" className={h2}>
        Different Types of Italic Text
      </h2>
      <ul className={ul}>
        <li>Mathematical Italic Serif</li>
        <li>Mathematical Bold Italic Serif</li>
        <li>Mathematical Sans-Serif Italic</li>
        <li>Mathematical Sans-Serif Bold Italic</li>
        <li>Mathematical Script</li>
        <li>Mathematical Bold Script</li>
      </ul>

      <h2 id="italic-vs-cursive" className={h2}>
        Italic Text vs Cursive Text
      </h2>
      <p className={p}>
        Italic styles resemble slanted print. Script styles look more
        calligraphic. Both are still discrete Unicode letters—neither is a true
        connected handwriting font.
      </p>

      <h2 id="unicode-vs-html" className={h2}>
        Unicode Italic vs HTML Italic
      </h2>
      <p className={p}>
        HTML <code>&lt;i&gt;</code>/<code>&lt;em&gt;</code> and CSS{' '}
        <code>font-style</code> keep the underlying characters as plain letters
        while changing presentation—better for accessibility and SEO. Unicode
        italic substitutes different characters, which can confuse search and
        screen readers.
      </p>

      <h2 id="where" className={h2}>
        Where Can You Use Italic Unicode Text?
      </h2>
      <p className={p}>
        Creative captions, profile fields that allow special characters, chat
        messages, and informal notes. Always verify the destination app; username
        rules and font coverage differ widely.
      </p>

      <h2 id="display" className={h2}>
        Why Do Some Italic Characters Display Differently?
      </h2>
      <p className={p}>
        Devices substitute fonts when a glyph is missing. That can change
        appearance or show tofu boxes. We do not claim universal Instagram,
        WhatsApp, Discord, TikTok, or Facebook compatibility.
      </p>

      <h2 id="limitations" className={h2}>
        Limitations of Unicode Text Generators
      </h2>
      <ul className={ul}>
        <li>Screen-reader pronunciation can be awkward.</li>
        <li>Search may not match plain-letter queries.</li>
        <li>Platform character limits still apply.</li>
        <li>Not a substitute for semantic document formatting.</li>
      </ul>

      <h2 id="it-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...ITALIC_TEXT_FAQS]} />
      </div>
    </article>
  );
}
