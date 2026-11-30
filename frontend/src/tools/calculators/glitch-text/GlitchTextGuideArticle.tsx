import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GLITCH_TEXT_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function GlitchTextGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Glitch Text Generator?
      </h2>
      <p className={p}>
        A tool that turns normal typed text into copyable Unicode with stacked
        combining marks so letters look corrupted, haunted, or “glitched.”
      </p>

      <h2 id="what-glitch" className={h2}>
        What Is Glitch Text?
      </h2>
      <p className={p}>
        Glitch text is ordinary characters plus decorative combining marks. It
        travels as text—not as an image filter or installed typeface.
      </p>

      <h2 id="zalgo" className={h2}>
        What Is Zalgo Text?
      </h2>
      <p className={p}>
        Zalgo is a meme name for dense vertical combining-mark stacks that make
        letters look like they are melting or crawling with noise.
      </p>

      <h2 id="how-unicode" className={h2}>
        How Unicode Glitch Text Works
      </h2>
      <p className={p}>
        After each base grapheme, the generator appends marks from above, middle
        (through), and below pools. Intensity controls how many marks attach.
      </p>

      <h2 id="combining" className={h2}>
        What Are Combining Characters?
      </h2>
      <p className={p}>
        Unicode characters that modify the previous base letter—accents,
        overlays, and underlines that render as one visual cluster when fonts
        support them.
      </p>

      <h2 id="make" className={h2}>
        How to Make Glitch Text
      </h2>
      <ul className={ul}>
        <li>Enter or paste text.</li>
        <li>Choose a style and intensity.</li>
        <li>Optionally regenerate for a new seed.</li>
        <li>Copy the Unicode result.</li>
      </ul>

      <h2 id="how-to" className={h2}>
        How to Use the Glitch Text Generator
      </h2>
      <p className={p}>
        Live preview updates as you type. Custom mode unlocks direction
        checkboxes. Keep the original text panel for accessibility.
      </p>

      <h2 id="types" className={h2}>
        Different Types of Glitch Text
      </h2>
      <p className={p}>
        Classic balances all directions; Zalgo boosts density; Light/Heavy clamp
        intensity; Underline/Overline/Strikethrough bias one pool.
      </p>

      <h2 id="light-heavy" className={h2}>
        Light vs. Heavy Glitch Effects
      </h2>
      <p className={p}>
        Light stays subtle; heavy and extreme pack more marks per letter (still
        capped for safety).
      </p>

      <h2 id="directions" className={h2}>
        Above, Middle, and Below Text Distortion
      </h2>
      <p className={p}>
        Above marks float over letters; middle marks cut through; below marks
        hang under the baseline. Mix them for classic Zalgo looks.
      </p>

      <h2 id="copy" className={h2}>
        How to Copy and Paste Glitch Text
      </h2>
      <p className={p}>
        Use Copy glitch text. Paste into the destination app and check whether
        marks survive moderation or normalization.
      </p>

      <h2 id="discord" className={h2}>
        Glitch Text for Discord
      </h2>
      <p className={p}>
        Fun in chat; nicknames and some channels may reject extreme sequences.
      </p>

      <h2 id="social" className={h2}>
        Glitch Text for Social Media
      </h2>
      <p className={p}>
        Bios and captions sometimes accept mild glitch text. Platforms differ
        widely—always preview.
      </p>

      <h2 id="gaming" className={h2}>
        Glitch Text for Gaming Profiles
      </h2>
      <p className={p}>
        Most games forbid combining-mark names. Prefer plain identifiers.
      </p>

      <h2 id="writing" className={h2}>
        Glitch Text for Creative Writing
      </h2>
      <p className={p}>
        Use sparingly for atmosphere. Heavy stacks tire readers and break
        layout.
      </p>

      <h2 id="vs-fonts" className={h2}>
        Unicode Glitch Text vs. Font Effects
      </h2>
      <p className={p}>
        CSS filters and glitch fonts change drawing only on that page. Unicode
        glitch travels with the characters themselves.
      </p>

      <h2 id="devices" className={h2}>
        Why Glitch Text Looks Different Across Devices
      </h2>
      <p className={p}>
        Mark positioning depends on the font and renderer. Missing coverage may
        show boxes or flat accents.
      </p>

      <h2 id="removed" className={h2}>
        Why Some Platforms Remove Combining Marks
      </h2>
      <p className={p}>
        Filters fight abuse, spoofing, and layout attacks by normalizing or
        stripping marks.
      </p>

      <h2 id="a11y" className={h2}>
        Glitch Text and Accessibility
      </h2>
      <p className={p}>
        Screen readers may announce marks oddly. Always keep an original plain
        text nearby for meaning.
      </p>

      <h2 id="readable" className={h2}>
        Tips for Creating Readable Glitch Text
      </h2>
      <ul className={ul}>
        <li>Start around intensity 20–40.</li>
        <li>Prefer light or underline for short labels.</li>
        <li>Leave spaces undecorated.</li>
      </ul>

      <h2 id="problems" className={h2}>
        Common Glitch Text Problems
      </h2>
      <ul className={ul}>
        <li>Text cut off by line-height</li>
        <li>Marks stripped on paste</li>
        <li>Unreadable extreme settings</li>
      </ul>

      <h2 id="remove" className={h2}>
        How to Remove Glitch Effects from Text
      </h2>
      <p className={p}>
        Prefer regenerating from the original. To clean pasted Zalgo elsewhere,
        strip characters in the Combining Diacritical Marks blocks with a
        Unicode-aware tool.
      </p>

      <h2 id="gt-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...GLITCH_TEXT_FAQS]} />
      </div>
    </article>
  );
}
