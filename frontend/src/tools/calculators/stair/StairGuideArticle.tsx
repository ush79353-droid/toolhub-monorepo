import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { STAIR_FAQS } from './content';
import { FRACTION_ROWS } from './types';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-6 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

export function StairGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="stair-terms" className={h2}>
        Stair Terminology and Common Building Codes
      </h2>
      <p className={p}>
        Stair construction involves geometry, structure, and safety rules that
        vary by jurisdiction. Use this tool for planning estimates, then verify
        local codes with a qualified professional.
      </p>
      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/tile-calculator"
          className="font-medium underline-offset-2 hover:underline"
        >
          Tile Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/flooring-calculator"
          className="font-medium underline-offset-2 hover:underline"
        >
          Flooring Calculator
        </Link>
      </div>

      <h3 id="stair-run" className={h3}>
        Run/Tread
      </h3>
      <p className={p}>
        The run (tread depth) is the horizontal part you step on. Total run is
        the sum of tread intervals. With N risers, there are usually N−1 tread
        intervals because the upper landing finishes the flight.
      </p>

      <h3 id="stair-rise" className={h3}>
        Rise/Riser
      </h3>
      <p className={p}>
        Rise is the vertical height of one step. Total rise is the full floor-to-floor
        height. Individual rise = total rise ÷ number of risers.
      </p>

      <h3 id="stair-nosing" className={h3}>
        Nosing
      </h3>
      <p className={p}>
        Nosing is the tread edge projection beyond the riser. It can improve
        walking comfort and appearance; local rules may limit projection.
      </p>

      <h3 id="stair-headroom" className={h3}>
        Headroom
      </h3>
      <p className={p}>
        Headroom is clearance from tread nosing up to the obstruction above.
        Floor thickness and opening size affect usable clearance—plan openings
        carefully.
      </p>

      <h3 id="stair-width" className={h3}>
        Stair Width
      </h3>
      <p className={p}>
        Width affects accessibility and traffic. Code minimums differ by building
        type and occupancy.
      </p>

      <h3 id="stair-rails" className={h3}>
        Handrails &amp; Guardrails
      </h3>
      <p className={p}>
        Handrails aid continuous guidance; guardrails protect open sides and
        landings. Baluster spacing and heights are typically regulated.
      </p>

      <h3 id="stair-stringer" className={h3}>
        Stringer
      </h3>
      <p className={p}>
        The stringer supports treads and risers. Length follows the stair
        hypotenuse √(rise² + run²). Standard vs flush mounts change how the
        stringer meets the supporting structure.
      </p>

      <div className={callout}>
        Building-code disclaimer: dimensions and safety requirements vary by
        location and building type. Do not treat generic references as universal
        code requirements.
      </div>

      <h2 id="stair-fractions" className={h2}>
        Fraction to Decimal Conversion
      </h2>
      <p className={p}>
        Common fractional inches converted to decimals for measurement entry.
      </p>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">16ths</th>
              <th className="px-3 py-2 font-medium">8ths</th>
              <th className="px-3 py-2 font-medium">4ths</th>
              <th className="px-3 py-2 font-medium">2nds</th>
              <th className="px-3 py-2 font-medium">Decimal</th>
            </tr>
          </thead>
          <tbody>
            {FRACTION_ROWS.map((row, i) => (
              <tr
                key={row.sixteenths}
                className={i % 2 === 0 ? 'bg-white' : 'bg-muted/20'}
              >
                <td className="px-3 py-2 tabular-nums text-accent">
                  {row.sixteenths}
                </td>
                <td className="px-3 py-2 tabular-nums text-muted-foreground">
                  {row.eighths || '—'}
                </td>
                <td className="px-3 py-2 tabular-nums text-muted-foreground">
                  {row.fourths || '—'}
                </td>
                <td className="px-3 py-2 tabular-nums text-muted-foreground">
                  {row.halves || '—'}
                </td>
                <td className="px-3 py-2 tabular-nums text-accent">
                  {row.decimal}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="stair-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...STAIR_FAQS]} />
      </div>
    </article>
  );
}
