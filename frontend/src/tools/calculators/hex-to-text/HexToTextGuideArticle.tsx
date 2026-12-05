import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HTT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function HexToTextGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Hex-to-Text Converter turns hexadecimal byte values into readable
          text. Paste hex pairs, choose a character encoding (UTF-8 by
          default), and review the decoded result locally in your browser.
        </p>
      </section>

      <section id="htt-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this calculator for HEX-to-text conversion
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Input your HEX code in the Hex code field.</li>
          <li>Optionally select your character encoding.</li>
          <li>UTF-8 Unicode is selected by default.</li>
          <li>The converter decodes the hexadecimal bytes.</li>
          <li>The decoded text appears under Text conversion.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Each hexadecimal byte consists of two hexadecimal digits.
        </p>
        <div className={formulaBox}>
          <p>
            Example: <code>48 69</code> = <strong>Hi</strong>
          </p>
        </div>
      </section>

      <section id="htt-convert" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I convert from HEX to text?
        </h2>
        <p className="mt-3 text-muted-foreground">
          HEX input: <code>48 69</code>
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Split into pairs: <code>48</code> | <code>69</code>
          </li>
          <li>
            Convert each pair to decimal: 48₁₆ = 72₁₀, 69₁₆ = 105₁₀
          </li>
          <li>
            Interpret bytes with ASCII/UTF-8: 72 = H, 105 = i
          </li>
        </ol>
        <div className={calloutClass}>
          Final result: <strong>Hi</strong>. The same pairing process scales to
          longer hexadecimal strings and multibyte Unicode characters.
        </div>
      </section>

      <section id="htt-ff" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What does hexadecimal FF mean?
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>FF is a hexadecimal number equal to 255 decimal.</li>
          <li>It represents a byte with all eight bits set to 1.</li>
          <li>
            In ASCII it is outside the printable 0–127 range—not a standard
            printable ASCII character.
          </li>
          <li>Its glyph (if any) depends on the selected character encoding.</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          FF does not automatically mean a visible letter; encoding context
          matters.
        </p>
      </section>

      <section id="htt-0d" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the ASCII equivalent of the 0D HEX code?
        </h2>
        <p className="mt-3 text-muted-foreground">
          <code>0D</code> hex is decimal 13—ASCII Carriage Return (CR). It is a
          control character used in text formatting and classic line endings
          (CR, or CR+LF with <code>0A</code> Line Feed). It is not normally
          drawn as a visible glyph.
        </p>
      </section>

      <section id="htt-after-ff" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What comes after the FF hexadecimal?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>FF hexadecimal = 255 decimal.</li>
          <li>255 + 1 = 256.</li>
          <li>256 decimal = 100 hexadecimal.</li>
        </ol>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[240px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Hex</th>
                <th className="py-2 font-semibold">Decimal</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[
                ['FE', '254'],
                ['FF', '255'],
                ['100', '256'],
                ['101', '257'],
                ['102', '258'],
              ].map(([h, d]) => (
                <tr key={h} className="border-b border-border/70">
                  <td className="py-2 pr-3 font-mono">{h}</td>
                  <td className="py-2">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="htt-encoding" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Character encoding explained
        </h2>
        <p className="mt-3 text-muted-foreground">
          Character encoding maps byte sequences to characters. The same bytes
          can produce different text under different encodings—so pick the
          encoding that matches how the data was produced.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Encoding</th>
                <th className="py-2 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[
                ['ASCII', 'Basic English character set (0–127)'],
                ['UTF-8', 'Variable-length Unicode encoding'],
                ['UTF-16LE', 'UTF-16 little-endian'],
                ['UTF-16BE', 'UTF-16 big-endian'],
                ['Latin-1', 'Western European single-byte encoding'],
                ['Windows-1252', 'Common Windows Western encoding'],
              ].map(([e, d]) => (
                <tr key={e} className="border-b border-border/70">
                  <td className="py-2 pr-3 font-medium">{e}</td>
                  <td className="py-2">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="htt-binary" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hexadecimal and binary
        </h2>
        <p className="mt-3 text-muted-foreground">
          One hexadecimal digit represents four binary bits; two hex digits
          represent one byte (eight bits).
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[200px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Hex</th>
                <th className="py-2 font-semibold">Binary</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[
                ['0', '0000'],
                ['1', '0001'],
                ['A', '1010'],
                ['F', '1111'],
              ].map(([h, b]) => (
                <tr key={h} className="border-b border-border/70">
                  <td className="py-2 pr-3 font-mono">{h}</td>
                  <td className="py-2 font-mono">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="htt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...HTT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
