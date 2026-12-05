import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  EQ_FAQS,
  HISTORICAL_QUAKES,
  MMI_ROWS,
} from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnClass =
  'mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-950';
const tableClass =
  'mt-4 w-full overflow-x-auto rounded-xl border border-border text-sm';

export function EarthquakeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Earthquakes release energy as rocks slip along faults, radiating
          seismic waves through Earth. Magnitude summarizes the size of the
          source; intensity describes shaking felt at a location. This
          calculator estimates approximate radiated energy from magnitude,
          compares energy ratios between magnitudes, and computes moment
          magnitude from seismic moment—without predicting earthquakes.
        </p>
        <div className={calloutClass}>
          Magnitude is not intensity. The same event can feel mild far away and
          severe near the epicenter.
        </div>
      </section>

      <section id="eq-richter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Richter scale</h2>
        <p className="mt-3 text-muted-foreground">
          The original Richter (local) magnitude ML is a logarithmic measure
          based on the amplitude of seismic waves recorded at a known distance.
          A one-unit increase corresponds to roughly ten times the wave
          amplitude for comparable measurements. The classic local scale was
          calibrated for regional Southern California instruments and is less
          suitable for the largest global earthquakes—modern reporting commonly
          uses moment magnitude (Mw) for large events.
        </p>
        <div className={formulaBox}>
          Local magnitude is amplitude- and distance-based; it is not the same
          formula as the radiated-energy relation used in the energy panel.
        </div>
      </section>

      <section id="eq-mw" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Moment magnitude scale
        </h2>
        <p className="mt-3 text-muted-foreground">
          Moment magnitude Mw is tied to seismic moment M₀, which reflects fault
          rupture: shear modulus μ, rupture area A, and average slip D.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>M₀ = μ A D</strong> (SI: Pa · m² · m → N·m)
          </p>
          <p>
            <strong>Mw = (2/3)(log₁₀ M₀ − 9.1)</strong> with M₀ in N·m
          </p>
          <p>
            Example: μ = 30 GPa, A = 100 km², D = 1 m → M₀ = 3×10¹⁸ N·m → Mw ≈
            6.25
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Because Mw saturates less for great earthquakes than early local
          scales, seismologists prefer it for describing very large events.
        </p>
      </section>

      <section id="eq-mmi" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Modified Mercalli intensity scale
        </h2>
        <p className="mt-3 text-muted-foreground">
          MMI describes observed effects of shaking at a site (I–XII). It is not
          a magnitude and is not computed here from magnitude alone.
        </p>
        <div className={tableClass}>
          <table className="w-full min-w-[28rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">MMI</th>
                <th className="px-3 py-2 font-semibold">Label</th>
                <th className="px-3 py-2 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              {MMI_ROWS.map((row) => (
                <tr key={row.level} className="border-b border-border/70">
                  <td className="px-3 py-2 tabular-nums">{row.level}</td>
                  <td className="px-3 py-2">{row.title}</td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="eq-energy" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Earthquake magnitude and energy
        </h2>
        <p className="mt-3 text-muted-foreground">
          An empirical estimate of radiated seismic energy (joules) is:
        </p>
        <div className={formulaBox}>
          <p>
            <strong>log₁₀(E) = 1.5 M + 4.8</strong>
          </p>
          <p>
            <strong>E = 10^(1.5M + 4.8)</strong>
          </p>
          <p>
            Energy ratio: E₂/E₁ = 10^(1.5(M₂−M₁))
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example A: M = 6.0 → E = 10^13.8 J ≈ 6.31×10¹³ J.
        </p>
        <p className="mt-3 text-muted-foreground">
          Example B: M 6.0 vs M 5.0 → E₂/E₁ = 10^1.5 ≈ 31.62. A +1 magnitude
          step is about 31.6× the radiated energy under this relation, while
          amplitude scales about 10×—do not confuse the two.
        </p>
        <div className={calloutClass}>
          This energy figure is an empirical radiated-energy estimate for
          education, not total earthquake energy budget.
        </div>
      </section>

      <section id="eq-powerful" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Most powerful earthquakes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Selected instrumentally recorded great earthquakes (moment magnitude
          where applicable):
        </p>
        <div className={tableClass}>
          <table className="w-full min-w-[28rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Earthquake</th>
                <th className="px-3 py-2 font-semibold">Year</th>
                <th className="px-3 py-2 font-semibold">Location</th>
                <th className="px-3 py-2 font-semibold">Magnitude</th>
              </tr>
            </thead>
            <tbody>
              {HISTORICAL_QUAKES.map((q) => (
                <tr key={`${q.name}-${q.year}`} className="border-b border-border/70">
                  <td className="px-3 py-2">{q.name}</td>
                  <td className="px-3 py-2 tabular-nums">{q.year}</td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {q.location}
                  </td>
                  <td className="px-3 py-2 tabular-nums">{q.magnitude}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="eq-safety" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Warning: earthquake! What to do during an earthquake
        </h2>
        <div className={warnClass}>
          This calculator is not an early-warning or prediction system. Follow
          official emergency guidance for your area.
        </div>
        <h3 className="mt-4 text-base font-semibold text-accent">
          During an earthquake
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Drop, Cover, and Hold On.</li>
          <li>Stay away from windows.</li>
          <li>Protect your head and neck.</li>
          <li>Avoid elevators.</li>
          <li>Stay indoors until shaking stops if already inside.</li>
        </ul>
        <h3 className="mt-4 text-base font-semibold text-accent">
          If outdoors
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Move away from buildings.</li>
          <li>Avoid power lines.</li>
          <li>Stay in an open area.</li>
        </ul>
        <h3 className="mt-4 text-base font-semibold text-accent">
          After an earthquake
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Expect possible aftershocks.</li>
          <li>Check for injuries.</li>
          <li>Avoid damaged structures.</li>
          <li>Follow official emergency instructions.</li>
          <li>Be aware of possible secondary hazards.</li>
        </ul>
      </section>

      <section id="eq-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...EQ_FAQS]} />
        </div>
      </section>
    </article>
  );
}
