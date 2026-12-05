import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ALPHABET_CHART } from './unicode-mappings';
import { UPSIDE_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function UpsideDownTextGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is Upside-Down Text?
      </h2>
      <p className={p}>
        Upside-down text is ordinary writing rewritten with Unicode characters
        that look flipped, often with the reading order reversed so the string
        makes sense when a device is turned around—or simply for a playful look
        in messages and bios.
      </p>

      <h2 id="how-works" className={h2}>
        How an Upside-Down Text Generator Works
      </h2>
      <pre className={pre}>{`1. Segment text into grapheme clusters
2. Map known letters/digits/punctuation via a lookalike table
3. Keep unsupported graphemes unchanged
4. Optionally reverse each line (Reversed mode)
5. Copy the Unicode string`}</pre>

      <h2 id="unicode" className={h2}>
        Unicode Upside-Down Characters Explained
      </h2>
      <p className={p}>
        Most “flipped” letters come from phonetic, math, or specialty blocks.
        They are chosen for visual similarity, not because Unicode defines a
        rotated Latin alphabet.
      </p>

      <h2 id="normal-vs-reversed" className={h2}>
        What Is the Difference Between Normal and Reversed Text?
      </h2>
      <p className={p}>
        Normal applies the map and keeps order. Reversed applies the map, then
        reverses graphemes on each line independently.
      </p>

      <h2 id="why-reversed" className={h2}>
        Why Reversed Text Looks More Naturally Upside Down
      </h2>
      <p className={p}>
        Turning a page 180° also reverses left-to-right order. Reversed mode
        approximates that so <code>Hello</code> becomes something closer to how
        you would read it upside down.
      </p>

      <h2 id="how-flip" className={h2}>
        How to Flip Text Upside Down
      </h2>
      <p className={p}>
        Type above, leave Reversed selected (default), and copy. Switch to
        Normal if you only want lookalike glyphs without reversing order.
      </p>

      <h2 id="copy-paste" className={h2}>
        How to Copy and Paste Upside-Down Text
      </h2>
      <p className={p}>
        Use Copy text or Copy both. If the clipboard is blocked, select the
        output panel and copy manually.
      </p>

      <h2 id="messages" className={h2}>
        How to Use Upside-Down Text in Messages
      </h2>
      <p className={p}>
        Paste into chat apps that accept Unicode. Avoid using it for critical
        instructions that must be read by assistive technology.
      </p>

      <h2 id="instagram" className={h2}>
        Upside-Down Text for Instagram
      </h2>
      <p className={p}>
        Works in many captions and bios. Preview on mobile—fonts differ from
        desktop.
      </p>

      <h2 id="facebook" className={h2}>
        Upside-Down Text for Facebook
      </h2>
      <p className={p}>
        Posts often accept the characters; some feed surfaces may alter spacing
        or fall back glyphs.
      </p>

      <h2 id="discord" className={h2}>
        Upside-Down Text for Discord
      </h2>
      <p className={p}>
        Messages usually display the text. Nicknames and channel names may have
        stricter filters.
      </p>

      <h2 id="whatsapp" className={h2}>
        Upside-Down Text for WhatsApp
      </h2>
      <p className={p}>
        Chats commonly show the Unicode. Profile fields may be more limited.
      </p>

      <h2 id="usernames" className={h2}>
        Upside-Down Text for Usernames
      </h2>
      <p className={p}>
        Most platforms disallow specialty Unicode in handles. Prefer plain ASCII
        usernames.
      </p>

      <h2 id="bios" className={h2}>
        Upside-Down Text for Bios
      </h2>
      <p className={p}>
        Bios are a common place for decorative flips. Watch character limits—each
        lookalike still counts.
      </p>

      <h2 id="captions" className={h2}>
        Upside-Down Text for Captions
      </h2>
      <p className={p}>
        Fine for playful posts. Avoid for accessibility-critical captions or
        legal notices.
      </p>

      <h2 id="alphabet" className={h2}>
        Upside-Down Alphabet Chart
      </h2>
      <p className={p}>
        Lookalikes and approximations used by this tool (not mathematically
        rotated glyphs):
      </p>
      <div className="mt-3 overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[20rem] text-left text-sm text-accent">
          <thead className="bg-muted/30 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">Original</th>
              <th className="px-3 py-2 font-medium">Upside-down</th>
              <th className="px-3 py-2 font-medium">Note</th>
            </tr>
          </thead>
          <tbody>
            {ALPHABET_CHART.map((row) => (
              <tr key={row.original} className="border-t border-border">
                <td className="px-3 py-1.5 font-mono">{row.original}</td>
                <td className="px-3 py-1.5 font-mono">{row.upside}</td>
                <td className="px-3 py-1.5 text-xs text-muted-foreground">
                  {row.note}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="numbers" className={h2}>
        Upside-Down Numbers
      </h2>
      <pre className={pre}>{`0→0  1→Ɩ  2→ᄅ  3→Ɛ  4→ㄣ  5→ϛ  6→9  7→ㄥ  8→8  9→6`}</pre>

      <h2 id="punctuation" className={h2}>
        Upside-Down Punctuation
      </h2>
      <pre className={pre}>{`!→¡  ?→¿  .→˙  '→,  (↔)  [↔]  {↔}  <↔>`}</pre>

      <h2 id="mapping" className={h2}>
        Unicode Character Mapping
      </h2>
      <p className={p}>
        Mapping is a finite table. Characters outside the table pass through
        unchanged so data is never replaced with unrelated symbols.
      </p>

      <h2 id="limits" className={h2}>
        Why Some Letters Cannot Be Flipped Exactly
      </h2>
      <p className={p}>
        Unicode simply does not define a perfect rotated twin for every Latin
        letter. Some stay the same (o, x, s); others use distant lookalikes.
      </p>

      <h2 id="vs-mirrored" className={h2}>
        How Upside-Down Text Differs From Mirrored Text
      </h2>
      <p className={p}>
        Mirror text flips as in a mirror (left–right). Upside-down lookalikes
        approximate turning the page around.
      </p>

      <h2 id="vs-backward" className={h2}>
        How Upside-Down Text Differs From Backward Text
      </h2>
      <p className={p}>
        Backward text only reverses order. Upside-down mode also substitutes
        glyphs; Reversed combines both effects per line.
      </p>

      <h2 id="compat" className={h2}>
        Unicode Compatibility Across Devices
      </h2>
      <p className={p}>
        Missing fonts show tofu boxes. Moderation tools may strip unusual
        characters. Always preview on the target device.
      </p>

      <h2 id="emoji" className={h2}>
        How Emojis Behave in Upside-Down Text
      </h2>
      <p className={p}>
        Emoji sequences stay intact as grapheme clusters and are not rotated.
        Line reversal still moves whole emoji units safely.
      </p>

      <h2 id="multilingual" className={h2}>
        Multilingual Text Support
      </h2>
      <p className={p}>
        Non-mapped scripts are preserved. Only Latin letters, digits, and listed
        punctuation get lookalike substitutions.
      </p>

      <h2 id="a11y" className={h2}>
        Accessibility Considerations
      </h2>
      <p className={p}>
        Decorative flips can confuse screen readers and translation tools. Keep
        important meaning in plain text.
      </p>

      <h2 id="restore" className={h2}>
        How to Restore Normal Text
      </h2>
      <p className={p}>
        Save the original. Reverse mapping is ambiguous (many letters share
        shapes), so automatic restore is unreliable.
      </p>

      <h2 id="problems" className={h2}>
        Common Unicode Text Problems
      </h2>
      <pre className={pre}>{`Boxes / missing glyphs → font lacks the character
Rejected username → platform ASCII-only policy
Looks wrong after paste → app normalized Unicode
Hard to read → switch to Normal or use shorter phrases`}</pre>

      <h2 id="examples" className={h2}>
        Upside-Down Text Examples
      </h2>
      <pre className={pre}>{`hello (normal)   → ɥǝllo
hello (reversed) → ollǝɥ
Hello World! (reversed) → ¡plɹoM ollǝH`}</pre>

      <h2 id="creative" className={h2}>
        Creative Uses of Upside-Down Text
      </h2>
      <p className={p}>
        Playful bios, party invites, puzzle captions, or teaching Unicode
        lookalikes—never for passwords, legal copy, or safety-critical
        instructions.
      </p>

      <h2 id="upside-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...UPSIDE_FAQS]} />
      </div>
    </article>
  );
}
