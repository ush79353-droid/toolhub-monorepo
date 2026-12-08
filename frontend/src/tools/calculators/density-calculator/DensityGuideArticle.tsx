import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DENSITY_FAQS } from './content';
import {
  COMMON_DENSITY_UNITS,
  COMMON_MATERIAL_DENSITIES,
} from './referenceTables';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const formula =
  'mt-3 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-accent sm:text-sm';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';
const th =
  'bg-sky-700 px-3 py-2 text-left text-xs font-semibold text-white sm:text-sm';
const td = 'border-b border-border px-3 py-2 text-xs text-accent sm:text-sm';

export function DensityGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="density-explain" className={h2}>
        What is density?
      </h2>
      <p className={p}>
        The density of a material, typically denoted ρ, is its mass per unit
        volume. It is commonly expressed in kilograms per cubic meter (kg/m³).
        Use consistent units when calculating density.
      </p>
      <div className={formula}>
        ρ = m / V
        <br />
        <span className="font-sans text-muted-foreground">
          ρ density, m mass, V volume.
        </span>
      </div>
      <p className={p}>
        Solids and liquids usually change density only modestly under ordinary
        temperature and pressure. Gas density is strongly affected by both:
        higher pressure increases density; higher temperature at constant
        pressure decreases it. Water is unusual—its maximum density is near 4°C.
      </p>
      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/mass-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Mass Calculator
        </Link>{' '}
        (m = ρ × V).
      </div>

      <h2 id="density-units" className={h2}>
        Common Density Units
      </h2>
      <p className={p}>
        Conversion factors relative to kilogram per cubic meter (kg/m³).
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="min-w-full border-collapse">
          <thead>
            <tr>
              <th className={th}>Unit</th>
              <th className={`${th} text-right`}>kg/m³</th>
            </tr>
          </thead>
          <tbody>
            {COMMON_DENSITY_UNITS.map((row, i) => (
              <tr
                key={row.unit}
                className={i % 2 === 0 ? 'bg-white' : 'bg-muted/30'}
              >
                <td className={td}>{row.unit}</td>
                <td className={`${td} text-right tabular-nums`}>
                  {row.kgPerM3}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="density-materials" className={h2}>
        Density of Common Materials
      </h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="min-w-full border-collapse">
          <thead>
            <tr>
              <th className={th}>Material</th>
              <th className={`${th} text-right`}>Density in kg/m³</th>
            </tr>
          </thead>
          <tbody>
            {COMMON_MATERIAL_DENSITIES.map((row, i) => (
              <tr
                key={row.material}
                className={i % 2 === 0 ? 'bg-white' : 'bg-muted/30'}
              >
                <td className={td}>{row.material}</td>
                <td className={`${td} text-right tabular-nums`}>
                  {row.density}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="density-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...DENSITY_FAQS]} />
      </div>
    </article>
  );
}
