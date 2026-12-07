import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  attenuationDbToThdPercent,
  formatDb,
  formatThdPercent,
  thdPercentToAttenuationDb,
} from './calculation';
import { THD_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm text-accent';

const db1 = formatDb(thdPercentToAttenuationDb(1));
const thd60 = formatThdPercent(attenuationDbToThdPercent(-60));
const db01 = formatDb(thdPercentToAttenuationDb(0.1));
const thd20 = formatThdPercent(attenuationDbToThdPercent(-20));

export function ThdGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Audio and electronics specifications often quote total harmonic
          distortion (THD) as a percentage—or as an equivalent attenuation in
          decibels. This calculator converts between those two representations
          using the standard 20·log₁₀ amplitude-ratio identity, so you can read
          datasheets that mix % and dB without hand algebra.
        </p>
        <div className={calloutClass}>
          Quick check: 1% THD ↔ {db1} dB · −60 dB ↔ {thd60}% THD.
        </div>
      </section>

      <section id="thd-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is total harmonic distortion?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A pure sine wave has energy only at its fundamental frequency. Real
          amplifiers, converters, speakers, headphones, microphones, and audio
          interfaces add harmonic overtones at integer multiples of that
          fundamental. Harmonic distortion is that unwanted spectral family;
          <em> total</em> harmonic distortion summarizes how large those
          harmonics are relative to the fundamental under a defined test.
        </p>
        <p className="mt-3 text-muted-foreground">
          Datasheets may print THD as a percentage (for example 0.01%) or as a
          negative number of decibels (for example −80 dB). Both describe the
          same amplitude ratio when the 20·log₁₀ conversion is used. More
          negative attenuation means a smaller THD percentage and, all else
          equal, a cleaner sine under that measurement setup.
        </p>
        <div className={tipClass}>
          Distortion attenuation in this tool is a logarithmic view of the THD
          amplitude ratio—not a separate physical “loss” block in a signal
          chain.
        </div>
      </section>

      <section id="thd-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why is total harmonic distortion important?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Engineers use THD to compare amplifiers, DACs, ADCs, power supplies,
          and transducers under controlled conditions. Lower THD usually means
          less harmonic energy added to the fundamental, which supports more
          faithful reproduction of the intended waveform. Buyers also scan THD
          figures when ranking headphones, speakers, and interfaces.
        </p>
        <p className="mt-3 text-muted-foreground">
          Numbers alone are incomplete. Reported THD depends on fundamental
          frequency, drive level, load, measurement bandwidth, and whether the
          meter reports THD or THD+N (harmonics plus noise). A tiny THD at one
          watt into a resistive load may look different at clipping into a
          reactive speaker. Treat THD as one specification among SNR, IMD,
          frequency response, and listening tests—not a universal “sounds good”
          threshold.
        </p>
      </section>

      <section id="thd-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Total harmonic distortion calculation
        </h2>
        <p className="mt-3 text-muted-foreground">
          When THD is already known as a percentage of the fundamental
          amplitude, its equivalent distortion attenuation is:
        </p>
        <div className={formulaClass}>
          A<sub>dB</sub> = 20 · log<sub>10</sub>(THD / 100)
        </div>
        <p className="mt-3 text-muted-foreground">
          Solving for the percentage:
        </p>
        <div className={formulaClass}>
          THD = 100 · 10<sup>(A<sub>dB</sub> / 20)</sup>
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">THD</strong> — distortion factor in
            percent.
          </li>
          <li>
            <strong className="text-accent">A<sub>dB</sub></strong> — distortion
            attenuation in decibels (often negative for THD &lt; 100%).
          </li>
          <li>
            The factor <strong className="text-accent">20</strong> applies
            because this is an amplitude (voltage) ratio, not a power ratio.
          </li>
          <li>
            THD = 0% has no finite log; the calculator shows a zero-distortion
            state instead of Infinity.
          </li>
        </ul>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Verified examples
        </h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Given</th>
                <th className="px-3 py-2 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-mono text-xs sm:text-sm">
                  THD = 1%
                </td>
                <td className="px-3 py-2 font-mono text-xs sm:text-sm text-accent">
                  {db1} dB
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-mono text-xs sm:text-sm">
                  A = −60 dB
                </td>
                <td className="px-3 py-2 font-mono text-xs sm:text-sm text-accent">
                  {thd60}%
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-mono text-xs sm:text-sm">
                  THD = 0.1%
                </td>
                <td className="px-3 py-2 font-mono text-xs sm:text-sm text-accent">
                  {db01} dB
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-mono text-xs sm:text-sm">
                  A = −20 dB
                </td>
                <td className="px-3 py-2 font-mono text-xs sm:text-sm text-accent">
                  {thd20}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Laboratory THD definition
        </h3>
        <p className="mt-3 text-muted-foreground">
          Instruments typically compute THD from measured harmonic RMS voltages:
        </p>
        <div className={formulaClass}>
          THD(%) = 100 · √(V₂² + V₃² + … + Vₙ²) / V₁
        </div>
        <p className="mt-3 text-muted-foreground">
          where V₁ is the fundamental RMS and V₂…Vₙ are harmonic RMS components.
          The dB conversion above is only a logarithmic rewrite of that
          percentage ratio—it does not replace measuring the harmonics.
          <strong className="text-accent"> THD+N</strong> additionally includes
          noise (and sometimes other residuals) in the numerator, so it is not
          interchangeable with THD.
        </p>

        <div className={calloutClass}>
          Related tools:{' '}
          <Link
            href="/tools/rf-unit-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            RF Unit Converter
          </Link>
          {' · '}
          <Link
            href="/tools/pi-attenuator-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Pi Attenuator Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/op-amp-gain-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Op-Amp Gain Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/noise-pollution-calculator-maximal-exposure-time"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Noise Pollution Calculator
          </Link>
        </div>
      </section>

      <section id="thd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...THD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
