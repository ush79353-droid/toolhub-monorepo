import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AWG_REFERENCE_ROWS } from './awg-reference';
import { VD_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ol = 'mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';
const formula =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 px-3 py-2 font-mono text-xs text-accent';

function fmt(n: number, digits: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) >= 1000) return n.toExponential(3);
  return n.toPrecision(digits).replace(/\.?0+$/, '');
}

export function VoltageDropGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="vd-about" className={h2}>
        Voltage drop
      </h2>
      <p className={p}>
        When current moves through a wire, electrical potential must overcome
        resistance and impedance. Voltage drop is the potential lost along the
        conductor. It grows with current, length, and smaller wire size, and can
        dim lights, heat poorly, or reduce motor efficiency.
      </p>

      <h2 id="vd-causes" className={h2}>
        There are four major causes of voltage drop
      </h2>
      <ol className={ol}>
        <li>
          <strong className="text-accent">Wire material.</strong> Copper is more
          conductive than aluminum for the same cross-section; material sets
          resistivity and therefore drop.
        </li>
        <li>
          <strong className="text-accent">Wire size.</strong> Larger area lowers
          resistance. In AWG, gauge numbers fall as diameter rises (4/0 is larger
          than 14 AWG).
        </li>
        <li>
          <strong className="text-accent">Wire length.</strong> Resistance scales
          with length; long one-way runs (plus return) raise drop.
        </li>
        <li>
          <strong className="text-accent">Load current.</strong> Drop rises with
          current for a given conductor impedance.
        </li>
      </ol>

      <h2 id="vd-calc" className={h2}>
        Voltage drop calculation
      </h2>
      <p className={p}>
        Ohm’s law is the starting point: V = I × R. For a two-wire DC (or
        resistive) circuit with one-way length L and resistance per unit length
        R:
      </p>
      <pre className={formula}>V_drop = 2 × I × L × R</pre>
      <p className={p}>
        For single-phase AC with reactance X and power factor cos φ:
      </p>
      <pre className={formula}>
        V_drop = 2 × I × L × (R cos φ + X sin φ)
      </pre>
      <p className={p}>For balanced three-phase (line-to-line):</p>
      <pre className={formula}>
        V_drop = √3 × I × L × (R cos φ + X sin φ)
      </pre>
      <p className={p}>
        Percentage drop = V_drop / V_source × 100. Receiving voltage = V_source −
        V_drop. Parallel conductor sets divide R and X by the number of sets.
      </p>

      <h2 id="vd-awg" className={h2}>
        Typical AWG wire sizes
      </h2>
      <p className={p}>
        American Wire Gauge (AWG) describes solid non-ferrous conductor diameter
        (ASTM B258). Copper DC resistance below uses IEC 60228 resistivity at
        20°C — separate from NEC Chapter 9 AC impedance tables.
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[56rem] border-collapse text-xs">
          <thead>
            <tr className="bg-sky-700 text-left text-white">
              <th className="px-2 py-2 font-semibold">AWG</th>
              <th className="px-2 py-2 text-right font-semibold">Ø (in)</th>
              <th className="px-2 py-2 text-right font-semibold">Ø (mm)</th>
              <th className="px-2 py-2 text-right font-semibold">Turns/in</th>
              <th className="px-2 py-2 text-right font-semibold">Turns/cm</th>
              <th className="px-2 py-2 text-right font-semibold">Area mm²</th>
              <th className="px-2 py-2 text-right font-semibold">kcmil</th>
              <th className="px-2 py-2 text-right font-semibold">Cu Ω/km</th>
              <th className="px-2 py-2 text-right font-semibold">
                Cu Ω/1000 ft
              </th>
            </tr>
          </thead>
          <tbody>
            {AWG_REFERENCE_ROWS.map((row, i) => (
              <tr
                key={row.awg}
                className={i % 2 === 0 ? 'bg-white' : 'bg-muted/40'}
              >
                <td className="border-t border-border px-2 py-1.5 font-medium text-accent">
                  {row.label}
                </td>
                <td className="border-t border-border px-2 py-1.5 text-right tabular-nums text-muted-foreground">
                  {fmt(row.diameterInch, 4)}
                </td>
                <td className="border-t border-border px-2 py-1.5 text-right tabular-nums text-muted-foreground">
                  {fmt(row.diameterMm, 4)}
                </td>
                <td className="border-t border-border px-2 py-1.5 text-right tabular-nums text-muted-foreground">
                  {fmt(row.turnsPerInch, 4)}
                </td>
                <td className="border-t border-border px-2 py-1.5 text-right tabular-nums text-muted-foreground">
                  {fmt(row.turnsPerCm, 4)}
                </td>
                <td className="border-t border-border px-2 py-1.5 text-right tabular-nums text-muted-foreground">
                  {fmt(row.areaMm2, 4)}
                </td>
                <td className="border-t border-border px-2 py-1.5 text-right tabular-nums text-muted-foreground">
                  {fmt(row.areaKcmil, 4)}
                </td>
                <td className="border-t border-border px-2 py-1.5 text-right tabular-nums text-muted-foreground">
                  {fmt(row.copperOhmPerKm, 4)}
                </td>
                <td className="border-t border-border px-2 py-1.5 text-right tabular-nums text-muted-foreground">
                  {fmt(row.copperOhmPer1000Ft, 4)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/ohms-law-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Ohms Law Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/12-volt-wire-size-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          12V Wire Calculator
        </Link>
      </div>

      <h2 id="vd-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...VD_FAQS]} />
      </div>
    </article>
  );
}
