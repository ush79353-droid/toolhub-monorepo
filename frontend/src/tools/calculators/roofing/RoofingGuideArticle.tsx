import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RoofPitchDiagram } from './diagrams';
import { ROOF_FAQS, SLOPE_TABLE } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function RoofingGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="roof-understanding" className={h2}>
        Understanding roofing area
      </h2>
      <p className={p}>
        The calculated area is only an estimation. For complex roofs with
        multiple sections or dormers, measure each plane and add the areas for a
        more accurate total. Different sections can have different pitches.
        Material takeoffs often add waste beyond bare surface area.
      </p>

      <h2 id="roof-materials" className={h2}>
        Common roofing materials
      </h2>
      <ul className={ul}>
        <li>
          <strong className="text-accent">Asphalt shingles</strong> — common,
          relatively light, coverage sold by bundles/squares.
        </li>
        <li>
          <strong className="text-accent">Metal roofing</strong> — durable
          panels or shingles; check panel coverage and overlaps.
        </li>
        <li>
          <strong className="text-accent">Clay / concrete tiles</strong> —
          heavier; structure and underlayment matter.
        </li>
        <li>
          <strong className="text-accent">Slate</strong> — long-lasting and
          heavy; specialized installation.
        </li>
        <li>
          <strong className="text-accent">Membrane roofing</strong> — often used
          on low-slope roofs; seams and flashings drive waste.
        </li>
      </ul>
      <p className={p}>
        Durability, weight, lifespan, and cost vary by product and climate—treat
        published averages as rough guidance only.
      </p>

      <h2 id="roof-pitch" className={h2}>
        Roof pitch
      </h2>
      <p className={p}>
        Roof pitch is the roof&apos;s vertical rise divided by its horizontal
        run. It is related to slope but not identical to percent grade. A 7/12
        pitch rises 7 units for every 12 units of run.
      </p>
      <p className={p}>
        Pitch affects surface area, drainage, snow shedding, material choice,
        installation difficulty, and cost.
      </p>
      <ul className={ul}>
        <li>Roof pitch = rise / run</li>
        <li>Roof angle = arctan(rise / run)</li>
        <li>Slope correction factor = √(1 + (rise / run)²)</li>
      </ul>
      <RoofPitchDiagram rise={6} />

      <h2 id="roof-table" className={h2}>
        Typical slope correction factors
      </h2>
      <p className={p}>
        Multiply house base area by the factor for a simple roof without eaves
        adjustments. Values are rounded for reference; the calculator uses full
        precision.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[18rem] border-collapse text-sm">
          <thead>
            <tr className="bg-sky-700 text-white">
              <th className="border border-sky-800 px-3 py-2 text-left font-medium">
                Pitch
              </th>
              <th className="border border-sky-800 px-3 py-2 text-right font-medium">
                Angle
              </th>
              <th className="border border-sky-800 px-3 py-2 text-right font-medium">
                Multiply by
              </th>
            </tr>
          </thead>
          <tbody>
            {SLOPE_TABLE.map((row, i) => (
              <tr
                key={row.pitch}
                className={i % 2 === 0 ? 'bg-white' : 'bg-muted/40'}
              >
                <td className="border border-border px-3 py-1.5 text-accent">
                  {row.pitch}
                </td>
                <td className="border border-border px-3 py-1.5 text-right tabular-nums text-muted-foreground">
                  {row.angle.toFixed(1)}°
                </td>
                <td className="border border-border px-3 py-1.5 text-right tabular-nums text-muted-foreground">
                  {row.factor.toFixed(3)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="roof-related" className={h2}>
        Related calculators
      </h2>
      <div className="mt-3 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm">
        Related:{' '}
        <Link
          href="/tools/area-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Area Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/roof-pitch-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Roof Pitch Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/roof-shingle-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Roof Shingle Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/square-footage-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Square Footage Calculator
        </Link>
      </div>

      <h2 id="roof-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...ROOF_FAQS]} />
      </div>
    </article>
  );
}
