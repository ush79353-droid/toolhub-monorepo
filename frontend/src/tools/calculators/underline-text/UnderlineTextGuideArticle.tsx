import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { UNDERLINE_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function UnderlineTextGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is an Underline Text Generator?
      </h2>
      <p className={p}>
        An Omega Calculators tool that turns ordinary text into copyable Unicode
        strings with combining underline marks—continuous, separated, double,
        wavy, and dotted—without relying on CSS underlines.
      </p>

      <h2 id="how-unicode" className={h2}>
        How Unicode Underline Text Works
      </h2>
      <p className={p}>
        Each eligible grapheme keeps its base character and gains a combining
        mark such as U+0332 (low line) or U+0333 (double low line). The mark
        travels with the text when you copy and paste.
      </p>

      <h2 id="vs-css" className={h2}>
        Difference Between Unicode Underlining and CSS Underlining
      </h2>
      <p className={p}>
        CSS <code>text-decoration: underline</code> only styles displayed text in
        a page. Unicode underlines change the character sequence itself so other
        apps can receive the decoration—if they support the marks.
      </p>

      <h2 id="how-generate" className={h2}>
        How to Generate Copyable Underlined Text
      </h2>
      <pre className={pre}>{`1. Type or paste your text
2. Preview five live Unicode styles
3. Copy one style or copy all
4. Paste into a supporting app`}</pre>

      <h2 id="continuous" className={h2}>
        Continuous Underline Explained
      </h2>
      <p className={p}>
        Applies the combining low line to letters and ordinary spaces to reduce
        gaps between words. Fonts still draw per-character marks, so continuity
        is approximate.
      </p>

      <h2 id="separated" className={h2}>
        Separated Underline Explained
      </h2>
      <p className={p}>
        Underlines visible characters but leaves ordinary spaces unmarked so
        words keep clear gaps.
      </p>

      <h2 id="double" className={h2}>
        Double Underline Explained
      </h2>
      <p className={p}>
        Uses combining double low line (U+0333) for a double-stroke look under
        each base grapheme.
      </p>

      <h2 id="wavy" className={h2}>
        Wavy Underline Explained
      </h2>
      <p className={p}>
        Uses combining tilde below (U+0330). Appearance ranges from subtle waves
        to uneven curves depending on the font.
      </p>

      <h2 id="dotted" className={h2}>
        Dotted Underline Explained
      </h2>
      <p className={p}>
        Uses combining dot below (U+0323). Useful when you want a softer,
        dotted emphasis under letters.
      </p>

      <h2 id="copy-paste" className={h2}>
        How to Copy and Paste Underlined Text
      </h2>
      <p className={p}>
        Use each card’s Copy button or Copy all styles. If the clipboard is
        blocked, select the preview text and copy manually.
      </p>

      <h2 id="social" className={h2}>
        Using Underlined Text in Social Media
      </h2>
      <p className={p}>
        Captions and bios sometimes accept combining marks. Platforms may still
        normalize text or count marks against limits.
      </p>

      <h2 id="messaging" className={h2}>
        Using Underlined Text in Messaging Applications
      </h2>
      <p className={p}>
        Some chats show marks clearly; others flatten them. Prefer the app’s own
        formatting when available.
      </p>

      <h2 id="bios" className={h2}>
        Underlining Text in Usernames and Bios
      </h2>
      <p className={p}>
        Bios are more permissive than usernames. Always keep a plain backup—many
        sites reject decorative marks in handles.
      </p>

      <h2 id="documents" className={h2}>
        Underlining Text in Documents
      </h2>
      <p className={p}>
        For professional documents, use the editor’s underline command. Unicode
        decoration is a portability trick, not a document style system.
      </p>

      <h2 id="web" className={h2}>
        Underlining Hyperlinks and Web Text
      </h2>
      <p className={p}>
        On the web, underline usually means a link. Avoid decorative Unicode
        underlines that look like links but are not.
      </p>

      <h2 id="combining" className={h2}>
        Unicode Combining Marks Explained
      </h2>
      <pre className={pre}>{`Base + mark → single visual cluster
Example: h + U+0332 → h̲`}</pre>

      <h2 id="compat" className={h2}>
        Unicode Compatibility Limitations
      </h2>
      <p className={p}>
        Missing glyphs, aggressive normalization, and message filters can remove
        or misplace marks. Test in the destination app before publishing.
      </p>

      <h2 id="screen-readers" className={h2}>
        Underlined Text and Screen Readers
      </h2>
      <p className={p}>
        Readers may ignore marks, spell them out, or produce noisy output.
        Decorative underlines are not a reliable emphasis cue for assistive tech.
      </p>

      <h2 id="a11y" className={h2}>
        Underlined Text and Accessibility
      </h2>
      <p className={p}>
        Prefer semantic emphasis (<code>&lt;em&gt;</code>, native underline, or
        clear wording). Do not rely on Unicode decoration alone to convey meaning.
      </p>

      <h2 id="word" className={h2}>
        Underlining Text in Microsoft Word
      </h2>
      <p className={p}>
        Use Ctrl+U / Cmd+U or the ribbon Underline control for editable, styled
        underline that stays tied to Word’s formatting model.
      </p>

      <h2 id="docs" className={h2}>
        Underlining Text in Google Docs
      </h2>
      <p className={p}>
        Format → Text → Underline keeps collaboration and accessibility cleaner
        than pasted combining marks.
      </p>

      <h2 id="discord" className={h2}>
        Underlining Text in Discord
      </h2>
      <p className={p}>
        Discord Markdown <code>__text__</code> underlines without Unicode marks.
        You can still paste generated styles for a decorative look.
      </p>

      <h2 id="instagram" className={h2}>
        Underlining Text in Instagram
      </h2>
      <p className={p}>
        Paste into captions or bios after generating. Preview on mobile—desktop
        and mobile fonts often disagree.
      </p>

      <h2 id="facebook" className={h2}>
        Underlining Text in Facebook
      </h2>
      <p className={p}>
        Pasting works in many posts, but feed clients may alter spacing or clip
        marks under descenders.
      </p>

      <h2 id="devices" className={h2}>
        Why Underlining May Look Different Across Devices
      </h2>
      <p className={p}>
        Mark placement is a font metrics problem. The same code points can sit
        tighter, looser, or clipped depending on the renderer.
      </p>

      <h2 id="vs-bold" className={h2}>
        Underline vs. Bold vs. Italic Text
      </h2>
      <p className={p}>
        Bold and italic often use dedicated Mathematical Alphanumeric characters
        or font weight/style. Underline here uses below-base combining marks
        instead of a separate “underlined alphabet.”
      </p>

      <h2 id="when-not" className={h2}>
        When Not to Use Decorative Underline Text
      </h2>
      <p className={p}>
        Avoid it for legal documents, forms, passwords, code, and any UI where
        underline means “link.” Skip it when accessibility or search indexing
        matters.
      </p>

      <h2 id="normalize" className={h2}>
        Unicode Normalization Considerations
      </h2>
      <p className={p}>
        NFC/NFD can rearrange or compose characters. Some servers normalize on
        save and may drop unfamiliar combining marks.
      </p>

      <h2 id="multilingual" className={h2}>
        Multilingual Underline Text
      </h2>
      <p className={p}>
        The generator is grapheme-aware and works with many scripts, but mark
        attachment quality varies widely outside Latin fonts.
      </p>

      <h2 id="problems" className={h2}>
        Common Underline Text Problems and Solutions
      </h2>
      <pre className={pre}>{`Marks missing after paste → app stripped combining characters
Huge character count → each mark counts toward limits
Looks gappy → try Continuous; still font-limited
Need real document underline → use Word/Docs native underline`}</pre>

      <h2 id="underline-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...UNDERLINE_FAQS]} />
      </div>
    </article>
  );
}
