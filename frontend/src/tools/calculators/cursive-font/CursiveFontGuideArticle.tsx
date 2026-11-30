import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CURSIVE_FONT_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function CursiveFontGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Cursive Font Generator?
      </h2>
      <p className={p}>
        A cursive font generator turns ordinary typed text into Unicode
        characters that look script-like, italic, or decorative so you can copy
        and paste them into apps that accept those symbols.
      </p>

      <h2 id="how-works" className={h2}>
        How Does a Cursive Font Generator Work?
      </h2>
      <p className={p}>
        Each letter is mapped to a different Unicode code point—often from the
        Mathematical Alphanumeric Symbols block. The result is still plain text,
        not an embedded font file or CSS style.
      </p>

      <h2 id="unicode-cursive" className={h2}>
        What Is Unicode Cursive Text?
      </h2>
      <p className={p}>
        “Unicode cursive” usually means Mathematical Script or Bold Script
        characters. They resemble calligraphy but are separate symbols from
        regular A–Z letters.
      </p>

      <h2 id="vs-fonts" className={h2}>
        Cursive Fonts vs. Unicode Script Characters
      </h2>
      <p className={p}>
        A cursive font is a typeface installed on a device. Unicode script
        characters travel with the text itself. Recipients need fonts that cover
        those code points; they do not need your local font file.
      </p>

      <h2 id="generate" className={h2}>
        How to Generate Cursive Text
      </h2>
      <ul className={ul}>
        <li>Enter or paste text in the box.</li>
        <li>Browse Script, Bold Script, italic, and decorative cards.</li>
        <li>Filter by category or search by name.</li>
        <li>Copy one style or copy all styles at once.</li>
      </ul>

      <h2 id="copy-paste" className={h2}>
        How to Copy and Paste Cursive Text
      </h2>
      <p className={p}>
        Use Copy on a card, then paste into the destination app. If paste looks
        wrong, the destination may lack glyphs or may normalize special
        characters.
      </p>

      <h2 id="instagram" className={h2}>
        Cursive Text for Instagram
      </h2>
      <p className={p}>
        Bios and captions often accept Unicode script. Preview on mobile and
        desktop—the same characters can render differently.
      </p>

      <h2 id="tiktok" className={h2}>
        Cursive Text for TikTok
      </h2>
      <p className={p}>
        Captions and profile text may show decorative Unicode, but coverage is
        not guaranteed. Keep a plain-text backup of important names.
      </p>

      <h2 id="facebook" className={h2}>
        Cursive Text for Facebook
      </h2>
      <p className={p}>
        Posts and comments frequently allow script characters. Page names and
        usernames are more likely to reject unusual ranges.
      </p>

      <h2 id="discord" className={h2}>
        Cursive Text for Discord
      </h2>
      <p className={p}>
        Messages usually display Unicode script. For emphasis, Discord Markdown
        italics remain clearer for accessibility than decorative letters.
      </p>

      <h2 id="messaging" className={h2}>
        Cursive Text for Messaging Applications
      </h2>
      <p className={p}>
        Messaging apps differ widely. Test a short sample before sending long
        decorative messages.
      </p>

      <h2 id="cursive-vs-italic" className={h2}>
        Cursive Writing vs. Italic Writing
      </h2>
      <p className={p}>
        Handwriting cursive connects strokes. Typographic italics slant letter
        forms. Unicode Script and Unicode Italic are two different mathematical
        alphabets—neither is penmanship.
      </p>

      <h2 id="math-script" className={h2}>
        Unicode Mathematical Script Explained
      </h2>
      <p className={p}>
        Mathematical Script was designed for symbolic math, not social bios. Some
        letters use older Letterlike Symbols (for example script B, E, H), so
        shapes can differ from a single designed typeface.
      </p>

      <h2 id="look-different" className={h2}>
        Why Some Cursive Letters Look Different
      </h2>
      <p className={p}>
        Exception glyphs, incomplete alphabets, and OS font choices change how
        each letter appears—even for the same Unicode point.
      </p>

      <h2 id="readable" className={h2}>
        How to Choose a Readable Cursive Style
      </h2>
      <p className={p}>
        Prefer Bold Script or Italic for short accents. Avoid dense Fraktur or
        heavy combining marks for long paragraphs.
      </p>

      <h2 id="compat" className={h2}>
        Unicode Font Compatibility
      </h2>
      <p className={p}>
        If you see empty boxes, the font stack lacks those glyphs. Compatibility
        is a property of the destination, not a promise of this generator.
      </p>

      <h2 id="responsible" className={h2}>
        How to Use Decorative Text Responsibly
      </h2>
      <p className={p}>
        Use decorative Unicode sparingly. Do not replace critical headings,
        legal text, or accessibility-sensitive content with lookalike letters.
      </p>

      <h2 id="history" className={h2}>
        History of Cursive Handwriting
      </h2>
      <p className={p}>
        Connected handwriting evolved for speed with pens and ink. Modern
        “cursive generators” reuse mathematical symbols that only resemble that
        tradition.
      </p>

      <h2 id="uses" className={h2}>
        Common Uses of Cursive Text
      </h2>
      <ul className={ul}>
        <li>Social bios and short decorative captions</li>
        <li>Informal chat nicknames where allowed</li>
        <li>Creative notes and aesthetic posts</li>
      </ul>

      <h2 id="limits" className={h2}>
        Limitations of Online Font Generators
      </h2>
      <ul className={ul}>
        <li>Incomplete character coverage for some styles</li>
        <li>Inconsistent rendering across devices</li>
        <li>Poor screen-reader behavior</li>
        <li>No universal social-media guarantee</li>
        <li>Not a substitute for real font licensing or design</li>
      </ul>

      <h2 id="cf-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...CURSIVE_FONT_FAQS]} />
      </div>
    </article>
  );
}
