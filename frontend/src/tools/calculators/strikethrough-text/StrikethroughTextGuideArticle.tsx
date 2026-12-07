import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  convertToCensoredText,
  convertToStrikethrough,
} from './calculation';
import { SK_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const hello = convertToStrikethrough('Hello');
const helloWorld = convertToStrikethrough('Hello World');
const censorFull = '█████ █████';
const censorPartial = convertToCensoredText('Hello World');

export function StrikethroughTextGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Strikethrough Text Generator turns ordinary text into Unicode
          strikethrough (and related overlays) plus a visual censored-text
          effect. Conversion happens in your browser so you can copy results
          into chats, captions, docs, and memes.
        </p>
        <div className={calloutClass}>
          Example: Hello World →{' '}
          <span className="font-mono text-xs sm:text-sm">{helloWorld}</span>
        </div>
      </section>

      <section id="sk-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is strikethrough text?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Strikethrough draws a line through letters to show deletion, irony,
          completed tasks, or playful formatting. A line through text changes
          how readers interpret it—often as “was written but crossed out.”
        </p>
        <p className="mt-3 text-muted-foreground">
          This tool embeds Unicode combining characters in the text itself. That
          differs from CSS <span className="font-mono">text-decoration:
          line-through</span>, which only styles a view and usually disappears
          when you paste into plain text.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Editing and proofreading</li>
          <li>Tracking changes and revisions</li>
          <li>Online humor and irony</li>
          <li>Completed tasks</li>
          <li>Censored or spoiler-style presentation</li>
          <li>Fun and creative formatting</li>
        </ul>
        <div className={calloutClass}>
          Copied Unicode strikethrough may render differently across platforms
          and fonts. Always preview before publishing.
        </div>
      </section>

      <section id="sk-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How strikethrough text works
        </h2>
        <h3 className="mt-4 text-lg font-semibold text-accent">
          Unicode combining characters
        </h3>
        <p className="mt-2 text-muted-foreground">
          The primary mark is U+0336 COMBINING LONG STROKE OVERLAY. It attaches
          to the preceding character (or grapheme cluster). Example: “Hello”
          becomes “{hello}”. This generator also offers U+0335 (short stroke)
          and U+0338 (long solidus) as verified variants.
        </p>
        <h3 className="mt-4 text-lg font-semibold text-accent">
          Markdown formatting
        </h3>
        <p className="mt-2 text-muted-foreground">
          Many apps use paired tildes:{' '}
          <span className="font-mono">~~strikethrough text~~</span>. Markdown
          needs a renderer; Unicode paste works in plain fields.
        </p>
        <h3 className="mt-4 text-lg font-semibold text-accent">
          Messaging applications
        </h3>
        <p className="mt-2 text-muted-foreground">
          Apps may use native formatting, Markdown, or accept Unicode combining
          marks. Copy-and-paste behavior differs for each method.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Method</th>
                <th className="px-3 py-2 font-semibold">How it works</th>
                <th className="px-3 py-2 font-semibold">Example</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2">Unicode combining mark</td>
                <td className="px-3 py-2">
                  Adds a combining stroke to characters
                </td>
                <td className="px-3 py-2 font-mono text-xs">{hello}</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Markdown</td>
                <td className="px-3 py-2">Uses paired tilde markers</td>
                <td className="px-3 py-2 font-mono text-xs">~~Hello~~</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Native formatting</td>
                <td className="px-3 py-2">Applies text-decoration styling</td>
                <td className="px-3 py-2">
                  <span className="line-through">Strikethrough text</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sk-censor" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why people use censored text
        </h2>
        <p className="mt-3 text-muted-foreground">
          People use censored-looking text for privacy-conscious presentation,
          spoilers, humor and memes, social formatting, editorial redaction
          looks, and visual emphasis—without always meaning true security.
        </p>
        <div className={warnClass}>
          <p className="font-semibold">Warning</p>
          <p className="mt-1">
            Visual masking is not secure redaction. If sensitive information
            must be removed, delete the original information rather than merely
            hiding it with symbols.
          </p>
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Full redaction:{' '}
            <span className="font-mono text-xs">{censorFull}</span>
          </li>
          <li>
            First-letter retention (this tool):{' '}
            <span className="font-mono text-xs">{censorPartial}</span>
          </li>
          <li>Partial redaction: keep structure, mask selected words</li>
          <li>Character masking: replace letters with █ or similar blocks</li>
        </ul>
      </section>

      <section id="sk-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use strikethrough text generator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Type or paste your text into the input field.</li>
          <li>The generator automatically creates strikethrough text.</li>
          <li>
            Review the generated strikethrough variants and censored version.
          </li>
          <li>Select the desired output.</li>
          <li>Click the corresponding copy button.</li>
          <li>Paste your result into your preferred application.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Rendering can differ between platforms. No submit button is
          required—outputs update as you type.
        </p>
      </section>

      <section id="sk-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Text formatting tools similar to a strikethrough text generator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Related Omega text tools (developed catalog routes):
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/sentence-case-converter"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Sentence Case Converter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/small-caps-generator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Small Caps Generator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/small-text-generator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Small Text Generator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/underline-text-generator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Underline Text Generator
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Standalone Superscript / Subscript Generator catalog rows may still
          be undeveloped—use Small Text Generator for those styles today.
        </p>
      </section>

      <section id="sk-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...SK_FAQS]} />
        </div>
      </section>
    </article>
  );
}
