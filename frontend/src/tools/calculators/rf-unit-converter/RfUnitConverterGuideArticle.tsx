import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateRFPower,
  convertWattsToDBm,
} from './calculation';
import { RF_FAQS } from './content';
import { voltageToRms } from './units';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function RfUnitConverterGuideArticle() {
  const pA = calculateRFPower(1, 50);
  const pB = calculateRFPower(2, 50);
  const vPeakRms = voltageToRms(1, 'V_peak');
  const pC = calculateRFPower(vPeakRms, 50);

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Convert RF voltage, impedance, and power units—including RMS vs peak
          vs peak-to-peak and dBm/dBW—using Ohm&apos;s law for real loads.
        </p>
      </section>

      <section id="rf-basics" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Basics: Ohm&apos;s law and electrical power
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>V = I × R</strong> · <strong>P = V × I</strong> ·{' '}
            <strong>P = V² / R</strong>
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          This converter uses <strong>P = Vrms² / Z</strong> when Z is entered
          as a real resistance (or Re(Z) for complex loads).
        </p>
      </section>

      <section id="rf-acdc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Alternate Current vs. Direct Current: AC/DC
        </h2>
        <div className={formulaBox}>
          <p>Vpeak = Vrms × √2 · Vpp = 2 × Vpeak</p>
          <p>Vrms = Vpeak / √2 · Vrms = Vpp / (2√2)</p>
        </div>
        <div className={calloutClass}>
          Peak ↔ RMS factors assume a sinusoidal waveform.
        </div>
      </section>

      <section id="rf-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the RF Unit Converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter impedance and unit.</li>
          <li>Enter voltage and choose RMS / peak / peak-to-peak.</li>
          <li>Pick the power display unit.</li>
          <li>Optionally show circuit current.</li>
        </ol>
      </section>

      <section id="rf-voltage" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Voltage conversion
        </h2>
        <p className="mt-3 text-muted-foreground">
          Scale among V / mV / µV and convert representations with √2 for
          sinusoids. Power always uses the RMS equivalent.
        </p>
      </section>

      <section id="rf-power" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Power conversion</h2>
        <div className={formulaBox}>
          <p>dBm = 10·log10(PmW) · dBW = 10·log10(PW)</p>
          <p>dBm = dBW + 30</p>
        </div>
      </section>

      <section id="rf-db" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding dBm and dBW
        </h2>
        <p className="mt-3 text-muted-foreground">
          0 dBm = 1 mW · 30 dBm = 1 W = 0 dBW. Logarithmic units need P &gt; 0;
          zero watts shows −∞ rather than a fake finite dB value.
        </p>
      </section>

      <section id="rf-z" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Impedance in RF systems
        </h2>
        <p className="mt-3 text-muted-foreground">
          Z = R + jX. Characteristic impedance is often 50 Ω (instruments) or
          75 Ω (video). Matching reduces reflections. Enter real resistance for
          this P = V²/Z model.
        </p>
      </section>

      <section id="rf-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Worked examples</h2>
        <div className={formulaBox}>
          <p>
            A: 1 Vrms · 50 Ω → P={pA} W = {pA * 1000} mW · dBm≈
            {(convertWattsToDBm(pA) ?? 0).toFixed(4)}
          </p>
          <p>
            B: 2 Vrms · 50 Ω → P={pB} W = {pB * 1000} mW
          </p>
          <p>
            C: 1 Vpeak → Vrms≈{vPeakRms.toFixed(4)} V → P={pC} W ={' '}
            {pC * 1000} mW · dBm=
            {convertWattsToDBm(pC)}
          </p>
        </div>
      </section>

      <section id="rf-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More tools for your project
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/pi-attenuator-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Pi Attenuator Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/impedance-matching-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Impedance Matching Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="rf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...RF_FAQS]} />
        </div>
      </section>
    </article>
  );
}
