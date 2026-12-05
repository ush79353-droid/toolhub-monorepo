import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  bitsToHex,
  float32ToBits,
  floatToFloat16Bits,
} from './calculation';
import { FP_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnBox =
  'mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const bits125 = float32ToBits(12.5).toString(2).padStart(32, '0');
const hex125 = bitsToHex(bits125);
const f16one = floatToFloat16Bits(1).toString(16).toUpperCase();

export function FloatingPointGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Floating-point numbers let computers store a huge range of real
          values using a fixed bit budget. This calculator converts decimals
          (or raw bit patterns) into IEEE 754 Float16, Float32, and Float64
          encodings so you can inspect sign, exponent, fraction, hex, and
          rounding error.
        </p>
      </section>

      <section id="fp-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the floating-point calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter a decimal number (or switch to binary bit-pattern mode).</li>
          <li>Choose a calculation mode (conversion, representation, or precision).</li>
          <li>Select Float16, Float32, or Float64.</li>
          <li>Review binary, hex, sign/exponent/fraction, and classification.</li>
          <li>Open precision analysis for machine epsilon and range limits.</li>
        </ol>
        <div className={calloutClass}>
          Example: 12.5 as Float32 → bits{' '}
          <code className="text-xs">{bits125}</code> · hex{' '}
          <strong>0x{hex125}</strong>. Float16 of 1 →{' '}
          <strong>0x{f16one}</strong>.
        </div>
      </section>

      <section id="fp-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a floating-point number?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Floating-point representation stores a real number as a sign, a
          significand, and an exponent—usually in base 2—so both very large and
          very small magnitudes fit in fixed-width words.
        </p>
        <div className={formulaBox}>
          <p className="font-medium">x = (−1)ˢ × M × 2ᴱ</p>
        </div>
      </section>

      <section id="fp-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How floating-point representation works
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert the integer and fractional parts to binary, normalize to
          1.F × 2ᴱ, store the biased exponent, and pack the fraction bits
          (implicit leading 1 for normals).
        </p>
        <div className={formulaBox}>
          <p>
            12.5₁₀ = 1100.1₂ = 1.1001₂ × 2³
          </p>
          <p>
            Float32: S=0, E_stored=3+127=130 → 10000010₂, fraction starts
            1001…
          </p>
        </div>
      </section>

      <section id="fp-ieee" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          IEEE 754 floating-point standard
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Format</th>
                <th className="py-2 pr-3 font-semibold">Total</th>
                <th className="py-2 pr-3 font-semibold">Sign</th>
                <th className="py-2 pr-3 font-semibold">Exp</th>
                <th className="py-2 font-semibold">Frac</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Float16</td>
                <td className="py-2 pr-3">16</td>
                <td className="py-2 pr-3">1</td>
                <td className="py-2 pr-3">5</td>
                <td className="py-2">10</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Float32</td>
                <td className="py-2 pr-3">32</td>
                <td className="py-2 pr-3">1</td>
                <td className="py-2 pr-3">8</td>
                <td className="py-2">23</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Float64</td>
                <td className="py-2 pr-3">64</td>
                <td className="py-2 pr-3">1</td>
                <td className="py-2 pr-3">11</td>
                <td className="py-2">52</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          Half precision saves bandwidth (graphics, ML); single is common in
          graphics and embedded; double is the default for scientific work and
          JavaScript&apos;s Number type.
        </p>
      </section>

      <section id="fp-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to represent a number using 32-bit floating-point format?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>12 → 1100₂; 0.5 → 0.1₂ → 1100.1₂</li>
          <li>Normalize: 1.1001 × 2³</li>
          <li>Sign = 0</li>
          <li>Biased exponent = 3 + 127 = 130 → 10000010₂</li>
          <li>Fraction = 10010000000000000000000₂</li>
        </ol>
        <div className={formulaBox}>
          <p className="break-all font-mono text-xs">
            {bits125}
          </p>
          <p>
            Hex: <strong>0x{hex125}</strong>
          </p>
        </div>
      </section>

      <section id="fp-errors" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Floating-point precision and rounding errors
        </h2>
        <p className="mt-3 text-muted-foreground">
          Finite binary fractions cannot encode every decimal exactly. Machine
          epsilon measures the spacing near 1. Tiny errors can accumulate in
          long computations; equality comparisons of floats need care.
        </p>
        <div className={warnBox}>
          <strong>0.1 + 0.2 ≠ 0.3</strong> in binary floating-point is
          expected: each literal is rounded, and their sum may not match the
          rounded encoding of 0.3. This is IEEE behavior, not necessarily a
          calculator bug.
        </div>
      </section>

      <section id="fp-special" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Normalized and subnormal numbers
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Normalized</strong> — exp ≠ 0 and ≠
            all-ones; leading significand bit is 1.
          </li>
          <li>
            <strong className="text-accent">Subnormal</strong> — exp = 0,
            fraction ≠ 0; leading bit is 0; values nearer to zero.
          </li>
          <li>
            <strong className="text-accent">±0</strong> — exp = 0, frac = 0;
            sign distinguishes +0 and −0.
          </li>
          <li>
            <strong className="text-accent">±Infinity</strong> — exp all-ones,
            frac = 0.
          </li>
          <li>
            <strong className="text-accent">NaN</strong> — exp all-ones, frac ≠
            0.
          </li>
        </ul>
      </section>

      <section id="fp-formulas" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Floating-point formulas
        </h2>
        <div className={formulaBox}>
          <p>x = (−1)ˢ × M × 2ᴱ</p>
          <p>E_stored = E_actual + Bias</p>
          <p>E_actual = E_stored − Bias</p>
          <p>Normalized: x = (−1)ˢ × (1.F)₂ × 2^(E_stored−Bias)</p>
          <p>Error = x_original − x_represented</p>
          <p>
            Relative error = |Error| / |x_original| (undefined when original is
            0)
          </p>
        </div>
      </section>

      <section id="fp-compare" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Comparison of floating-point formats
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[360px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Format</th>
                <th className="py-2 pr-2 font-semibold">Bias</th>
                <th className="py-2 pr-2 font-semibold">≈ Digits</th>
                <th className="py-2 font-semibold">Typical use</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/70">
                <td className="py-2 pr-2">Float16</td>
                <td className="py-2 pr-2">15</td>
                <td className="py-2 pr-2">~3–4</td>
                <td className="py-2">GPU, ML, storage</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-2">Float32</td>
                <td className="py-2 pr-2">127</td>
                <td className="py-2 pr-2">~7</td>
                <td className="py-2">Graphics, sensors</td>
              </tr>
              <tr>
                <td className="py-2 pr-2">Float64</td>
                <td className="py-2 pr-2">1023</td>
                <td className="py-2 pr-2">~15–16</td>
                <td className="py-2">Science, JS Number</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="fp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...FP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
