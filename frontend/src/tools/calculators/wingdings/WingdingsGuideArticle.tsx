import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  convertTextToWingdings,
  convertWingdingsToText,
  mappingReferenceRows,
} from './calculation';
import { MAPPING_SOURCE, SUPPORTED_BYTE_RANGE } from './mappings';
import { WD_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const helloFwd = convertTextToWingdings('HELLO');
const helloBack = convertWingdingsToText(helloFwd.output).output;
const sampleRows = mappingReferenceRows().filter((r) =>
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.includes(
    r.latin === '␠' ? ' ' : r.latin
  )
);

export function WingdingsGuideArticle() {
  const refRows = mappingReferenceRows();

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Wingdings maps ordinary keyboard characters to pictographs. This
          translator converts supported Latin/Windows bytes to their Unicode
          Wingdings 1 equivalents (and back) using a verified table—so you can
          share symbols without relying on the proprietary Wingdings font file.
        </p>
        <div className={calloutClass}>
          HELLO → <span className="text-lg">{helloFwd.output}</span> →{' '}
          <span className="font-mono">{helloBack}</span>
        </div>
      </section>

      <section id="wd-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is Wingdings?</h2>
        <p className="mt-3 text-muted-foreground">
          Wingdings is a dingbat typeface originally designed by Charles Bigelow
          and Kris Holmes (with Lucida roots) and popularized by Microsoft as a
          symbol font bundled with Windows and Office. Typing a letter does not
          draw that letter; the font substitutes a pictograph at that character
          code. The stored character code and the painted glyph are therefore
          different concepts—exactly why pasting “Wingdings text” between apps
          is fragile.
        </p>
        <p className="mt-3 text-muted-foreground">
          Unicode later encoded many of those pictographs so documents can use
          portable code points instead of a private font encoding. This tool
          works in that Unicode space for Wingdings 1.
        </p>
      </section>

      <section id="wd-purpose" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the purpose of the Wingdings font?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Before rich Unicode symbol coverage was common, designers used dingbat
          fonts for arrows, markers, ornaments, religious symbols, zodiac signs,
          and UI-like icons inside word processors and presentations. Wingdings
          packed hundreds of such glyphs into a single TrueType face selectable
          from the font menu.
        </p>
        <p className="mt-3 text-muted-foreground">
          Today most of those needs are better served by Unicode symbols or SVG
          icons, but Wingdings remains a cultural and educational reference for
          how symbol fonts worked.
        </p>
      </section>

      <section id="wd-dingbat" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Dingbat fonts beyond Wingdings
        </h2>
        <p className="mt-3 text-muted-foreground">
          Related Microsoft faces include Wingdings 2, Wingdings 3, and Webdings.
          Adobe’s Zapf Dingbats (and ITC Zapf Dingbats) is another classic
          family. Each collection has its own glyph inventory and byte layout—
          they are not interchangeable. This translator implements{' '}
          <strong className="text-accent">Wingdings 1 only</strong>.
        </p>
        <div className={tipClass}>{SUPPORTED_BYTE_RANGE}</div>
      </section>

      <section id="wd-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Wingdings translator — Example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Forward conversion maps each supported character’s byte to a Unicode
          scalar from the verified table; reverse conversion restores the byte
          character when the Unicode scalar is known.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Latin</th>
                <th className="px-3 py-2 font-semibold">Byte</th>
                <th className="px-3 py-2 font-semibold">Unicode</th>
                <th className="px-3 py-2 font-semibold">Glyph</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {sampleRows.map((r) => (
                <tr key={r.byteHex} className="border-b border-border">
                  <td className="px-3 py-2 font-mono text-accent">{r.latin}</td>
                  <td className="px-3 py-2 font-mono text-xs">{r.byteHex}</td>
                  <td className="px-3 py-2 font-mono text-xs">
                    {r.unicodeHex}
                  </td>
                  <td className="px-3 py-2 text-lg">{r.glyph}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example string HELLO renders as{' '}
          <span className="text-lg text-accent">{helloFwd.output}</span> and
          reverses to <span className="font-mono">{helloBack}</span>.
        </p>
        <div className={calloutClass}>
          Related tools:{' '}
          <Link
            href="/tools/ascii-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            ASCII Converter
          </Link>
          {' · '}
          <Link
            href="/tools/hex-to-text-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Hex-to-Text Converter
          </Link>
          {' · '}
          <Link
            href="/tools/small-text-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Small Text Generator
          </Link>
          {' · '}
          <Link
            href="/tools/sentence-case-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Sentence Case Converter
          </Link>
        </div>
      </section>

      <section id="wd-reference" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Wingdings character reference
        </h2>
        <p className="mt-3 text-muted-foreground">
          Complete verified Wingdings 1 mappings used by the engine (
          {refRows.length} entries). Source: {MAPPING_SOURCE}
        </p>
        <div className="mt-4 max-h-[28rem] overflow-auto rounded-xl border border-border">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead className="sticky top-0 bg-muted/90 backdrop-blur">
              <tr className="border-b border-border">
                <th className="px-3 py-2 font-semibold">Regular character</th>
                <th className="px-3 py-2 font-semibold">Wingdings encoding</th>
                <th className="px-3 py-2 font-semibold">Unicode</th>
                <th className="px-3 py-2 font-semibold">Rendered symbol</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {refRows.map((r) => (
                <tr key={r.byteHex} className="border-b border-border">
                  <td className="px-3 py-1.5 font-mono text-accent">
                    {r.latin}
                  </td>
                  <td className="px-3 py-1.5 font-mono text-xs">{r.byteHex}</td>
                  <td className="px-3 py-1.5 font-mono text-xs">
                    {r.unicodeHex}
                  </td>
                  <td className="px-3 py-1.5 text-base">{r.glyph}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="wd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...WD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
