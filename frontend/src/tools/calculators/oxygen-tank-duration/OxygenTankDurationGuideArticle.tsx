import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { O2_FAQS } from './content';
import { OXYGEN_TANKS } from './tanks';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnClass =
  'mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-950';

export function OxygenTankDurationGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Oxygen Tank Duration Calculator estimates how long a compressed
          medical oxygen cylinder may last at a continuous flow rate. Enter tank
          size, current gauge pressure, and prescribed flow to see an estimated
          remaining duration in minutes and as hours and minutes.
        </p>
        <p className="mt-3 text-muted-foreground">
          Actual usable time can differ because of manufacturer specifications,
          residual-pressure policies, regulator performance, temperature, and
          equipment. Use the result for planning only—not as a guarantee of
          supply or medical advice.
        </p>
        <div className={warnClass}>
          Always follow the oxygen flow rate prescribed by a qualified healthcare
          professional. Do not change oxygen settings based on this calculator.
          Maintain backup oxygen according to your clinician’s guidance.
        </div>
      </section>

      <section id="o2-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is oxygen tank duration?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Oxygen tank duration is the estimated time remaining before a
          compressed oxygen cylinder can no longer support a chosen continuous
          flow. It depends on cylinder capacity, remaining pressure, the
          tank-specific conversion factor, and the flow rate in liters per
          minute.
        </p>
        <p className="mt-3 text-muted-foreground">
          Reliable estimates help with transport planning, home oxygen logistics,
          and knowing when to change cylinders. They do not replace clinical
          judgment, device alarms, or supplier instructions.
        </p>
      </section>

      <section id="o2-using" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using the oxygen tank duration calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Select the tank size.</strong> Choose
            the cylinder letter from the dropdown. Each size maps to a capacity
            and conversion factor from the shared chart below.
          </li>
          <li>
            <strong className="text-accent">Enter tank pressure.</strong> Read the
            current gauge pressure in psi (not the tank’s rated full pressure
            unless the cylinder is full).
          </li>
          <li>
            <strong className="text-accent">Enter continuous flow rate.</strong>{' '}
            Use the prescribed LPM. Do not adjust clinical settings from this
            tool.
          </li>
          <li>
            <strong className="text-accent">Review remaining duration.</strong>{' '}
            The calculator shows estimated minutes and a readable hours-and-minutes
            label.
          </li>
        </ol>
        <div className={calloutClass}>
          Changing tank size, pressure, or flow immediately recalculates the
          estimate when inputs are valid.
        </div>
      </section>

      <section id="o2-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Oxygen tank duration formula
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>T = (P × CF) ÷ F</strong>
          </p>
          <p>T — estimated duration in minutes</p>
          <p>P — remaining cylinder pressure (psi)</p>
          <p>CF — tank-specific conversion factor (L/psi)</p>
          <p>F — continuous oxygen flow rate (LPM)</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Illustrative example (not a claim about every E-cylinder maker): E tank
          CF = 0.28, P = 2,000 psi, F = 2 LPM → T = (2,000 × 0.28) ÷ 2 = 280
          minutes = 4 hours 40 minutes.
        </p>
        <p className="mt-3 text-muted-foreground">
          Different sizes need different conversion factors because they store
          different gas volumes at the same pressure. Some clinical protocols also
          subtract a safe residual pressure (for example 200 psi) before applying
          the formula; this calculator follows the simple P × CF ÷ F estimate and
          notes that residual policies vary.
        </p>
      </section>

      <section id="o2-chart" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Oxygen tank duration chart
        </h2>
        <p className="mt-3 text-muted-foreground">
          The chart below is the same configuration dataset that drives the
          calculator dropdown. Capacities and factors are widely published
          educational references; verify against your cylinder’s label or supplier
          when precision matters.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Tank size</th>
                <th className="px-3 py-2 font-semibold">Capacity</th>
                <th className="px-3 py-2 font-semibold">Conversion factor</th>
              </tr>
            </thead>
            <tbody>
              {OXYGEN_TANKS.map((t) => (
                <tr key={t.tankCode} className="border-t border-border">
                  <td className="px-3 py-2 text-accent">{t.tankCode}</td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {t.capacityLiters.toLocaleString('en-US')} L
                  </td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {t.conversionFactor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="o2-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate oxygen tank duration
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify the oxygen cylinder size.</li>
          <li>Look up the matching conversion factor.</li>
          <li>Read the current cylinder pressure in psi.</li>
          <li>Note the prescribed continuous flow in LPM.</li>
          <li>Multiply pressure by the conversion factor.</li>
          <li>Divide by the flow rate to get minutes.</li>
          <li>Convert minutes into hours and minutes for readability.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          The result is an estimate of remaining usable duration under continuous
          flow. Pulse-dose conserving devices are not modelled here and typically
          last longer than continuous-flow estimates.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/oxygenation-index-calculator"
              className="text-primary hover:underline"
            >
              Oxygenation Index Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/pf-ratio-calculator"
              className="text-primary hover:underline"
            >
              PF Ratio Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="o2-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...O2_FAQS]} />
        </div>
      </section>
    </article>
  );
}
