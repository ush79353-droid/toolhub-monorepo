import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BOLD_TEXT_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent sm:text-2xl';
const p = 'mt-3 text-[15px] leading-7 text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1 pl-5 text-[15px] leading-7 text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 p-3 text-sm text-accent';

export function BoldTextGuideArticle() {
  return (
    <article className="max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Bold Text Generator?
      </h2>
      <p className={p}>
        A bold text generator turns ordinary letters into Unicode lookalike
        alphabets—bold, italic, script, Fraktur, monospace, and more—so you can
        copy and paste styled text into apps that allow those characters.
      </p>

      <h2 id="how-unicode" className={h2}>
        How Does Unicode Bold Text Work?
      </h2>
      <p className={p}>
        Unicode includes Mathematical Alphanumeric Symbols and enclosed
        alphanumerics. This tool maps A–Z, a–z, and supported digits to those
        code points. It does not change font-weight in CSS.
      </p>

      <h2 id="vs-regular" className={h2}>
        Bold Text vs. Regular Text
      </h2>
      <p className={p}>
        Regular text uses standard Latin letters. Unicode “bold” text uses
        different characters that merely look heavier in supporting fonts.
      </p>

      <h2 id="vs-html" className={h2}>
        Unicode Bold vs. HTML Bold
      </h2>
      <p className={p}>
        HTML <code className="text-accent">&lt;strong&gt;</code> / Markdown
        keeps meaning and accessibility. Unicode bold is decorative text for
        informal posts—not a substitute for semantic markup.
      </p>

      <h2 id="serif" className={h2}>
        Bold Serif Text
      </h2>
      <pre className={pre}>Hello → 𝐇𝐞𝐥𝐥𝐨</pre>

      <h2 id="sans" className={h2}>
        Bold Sans-Serif Text
      </h2>
      <pre className={pre}>Hello → 𝗛𝗲𝗹𝗹𝗼</pre>

      <h2 id="italic" className={h2}>
        Italic Unicode Text
      </h2>
      <p className={p}>
        Italic serif/sans maps letters to mathematical italic alphabets. Digits
        usually stay normal unless a style defines digit glyphs.
      </p>

      <h2 id="bold-italic" className={h2}>
        Bold Italic Unicode Text
      </h2>
      <pre className={pre}>Hello → 𝑯𝒆𝒍𝒍𝒐</pre>

      <h2 id="script" className={h2}>
        Script and Decorative Text
      </h2>
      <p className={p}>
        Script and bold script use calligraphic Unicode letters, including a few
        historical letter-like symbols for exceptions such as ℬ or ℯ.
      </p>

      <h2 id="fraktur" className={h2}>
        Fraktur Text
      </h2>
      <p className={p}>
        Fraktur and bold Fraktur provide blackletter-style capitals and
        lowercase for decorative use.
      </p>

      <h2 id="double" className={h2}>
        Double-Struck Text
      </h2>
      <p className={p}>
        Double-struck (blackboard bold) letters and digits—familiar from math
        notation for sets like ℝ.
      </p>

      <h2 id="mono" className={h2}>
        Monospace Text
      </h2>
      <pre className={pre}>Hello World 123 → 𝙷𝚎𝚕𝚕𝚘 𝚆𝚘𝚛𝚕𝚍 𝟷𝟸𝟹</pre>

      <h2 id="how-to" className={h2}>
        How to Use the Bold Text Generator
      </h2>
      <ul className={ul}>
        <li>Type or paste text in the box.</li>
        <li>Browse or filter styles.</li>
        <li>Copy any style you like.</li>
        <li>Favorite styles you reuse often (saved in this browser).</li>
      </ul>

      <h2 id="copy" className={h2}>
        How to Copy Bold Unicode Text
      </h2>
      <p className={p}>
        Use each row’s Copy button. Success feedback confirms the clipboard
        write. Clipboard permission denials require pasting manually from the
        preview.
      </p>

      <h2 id="instagram" className={h2}>
        How to Make Bold Text for Instagram
      </h2>
      <p className={p}>
        Generate a style, copy it, and paste into your bio or caption. Preview on
        mobile—some glyphs may fail or look uneven.
      </p>

      <h2 id="facebook" className={h2}>
        How to Use Bold Text on Facebook
      </h2>
      <p className={p}>
        Paste Unicode styles into posts or comments. Prefer short accents; long
        decorative paragraphs can be hard to read.
      </p>

      <h2 id="discord" className={h2}>
        Using Unicode Text in Discord
      </h2>
      <p className={p}>
        Unicode works in many messages. For emphasis that stays accessible, use
        Discord’s Markdown instead of decorative alphabets.
      </p>

      <h2 id="bios" className={h2}>
        Bold Text for Social Media Bios
      </h2>
      <p className={p}>
        Keep bios short and test searchability—some platforms index decorative
        letters poorly.
      </p>

      <h2 id="display" className={h2}>
        Why Some Unicode Fonts Do Not Display Correctly
      </h2>
      <p className={p}>
        Missing glyphs show as boxes or tofu. That is a font coverage issue on
        the viewing device, not a broken copy.
      </p>

      <h2 id="compat" className={h2}>
        Unicode Font Compatibility
      </h2>
      <p className={p}>
        Support varies by OS, browser, and app. Always verify on the target
        platform before publishing important text.
      </p>

      <h2 id="a11y" className={h2}>
        Unicode Font Accessibility
      </h2>
      <p className={p}>
        Assistive technologies may announce mathematical letters one by one.
        Avoid Unicode styles for critical instructions or legal text.
      </p>

      <h2 id="when-not" className={h2}>
        When Not to Use Decorative Unicode Text
      </h2>
      <ul className={ul}>
        <li>Official documents and resumes</li>
        <li>Passwords and security codes</li>
        <li>SEO-critical headings</li>
        <li>Forms that validate Latin-only input</li>
      </ul>

      <h2 id="usernames" className={h2}>
        Bold Text for Usernames
      </h2>
      <p className={p}>
        Many services ban or normalize fancy Unicode. Check rules before changing
        a handle you care about.
      </p>

      <h2 id="problems" className={h2}>
        Common Unicode Font Problems
      </h2>
      <ul className={ul}>
        <li>Boxes instead of letters</li>
        <li>Rejected usernames</li>
        <li>Odd screen-reader speech</li>
        <li>Search not finding the styled phrase</li>
      </ul>

      <h2 id="tips" className={h2}>
        Tips for Choosing Readable Text Styles
      </h2>
      <p className={p}>
        Prefer bold sans for short labels, avoid dense Fraktur for long
        paragraphs, and keep emoji outside the styled runs when clarity matters.
      </p>

      <h2 id="bt-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...BOLD_TEXT_FAQS]} />
      </div>
    </article>
  );
}
