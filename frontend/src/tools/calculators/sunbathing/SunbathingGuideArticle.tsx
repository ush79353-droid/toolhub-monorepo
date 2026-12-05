import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PHOTOTYPE_TABLE, SB_FAQS, UV_TABLE } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableClass =
  'mt-4 w-full overflow-x-auto rounded-xl border border-border text-sm';

export function SunbathingGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Sunbathing usually means deliberate outdoor UV exposure. Ultraviolet
          radiation can sunburn, age skin, damage DNA, and raise skin-cancer
          risk—even without a visible burn. The UV index summarizes
          sunburn-producing UV intensity. Fitzpatrick phototype describes
          typical skin responses but cannot predict a personal safe duration.
          SPF rates standardized UVB protection and is not a license to stay
          longer in the sun.
        </p>
        <div className={calloutClass}>
          This tool educates about UV risk and protection. It does{' '}
          <strong>not</strong> recommend intentional tanning. Related:{' '}
          <Link
            href="/tools/sunscreen-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Sunscreen Calculator
          </Link>
          .
        </div>
      </section>

      <section id="sb-tan-safely" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to tan safely?
        </h2>
        <p className="mt-3 text-muted-foreground">
          There is no risk-free way to tan from UV. Prefer shade, protective
          clothing, broad-spectrum sunscreen (applied and reapplied as labeled),
          UV-protective sunglasses, and checking the UV index before outdoor
          activity. Avoid tanning beds. Do not use sunscreen to extend
          intentional exposure.
        </p>
      </section>

      <section id="sb-uvi-tanning" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What do UV index and tanning have in common?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Both involve UV. Higher UV index means greater potential for rapid
          erythemal damage. Tanning is a biological response to UV stress—not a
          sign that exposure was safe. No UV index guarantees safe tanning.
        </p>
        <div className={tableClass}>
          <table className="w-full min-w-[28rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">UV Index</th>
                <th className="px-3 py-2 font-semibold">Category</th>
                <th className="px-3 py-2 font-semibold">Guidance</th>
              </tr>
            </thead>
            <tbody>
              {UV_TABLE.map((row) => (
                <tr key={row.range} className="border-b border-border/70">
                  <td className="px-3 py-2 tabular-nums">{row.range}</td>
                  <td className="px-3 py-2">{row.category}</td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.guidance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={formulaBox}>
          <p>
            <strong>E ≈ UVI / 40</strong> (erythemal irradiance, W/m²)
          </p>
          <p>
            <strong>D = E × t</strong> (dose, J/m²; t in seconds)
          </p>
          <p>
            <strong>SED = D / 100</strong> (1 SED = 100 J/m²)
          </p>
        </div>
      </section>

      <section id="sb-good-uvi" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Good UV index for tanning
        </h2>
        <p className="mt-3 text-muted-foreground">
          No UV index should be marketed as safe or recommended for intentional
          tanning. Low still allows cumulative damage; moderate and higher call
          for stronger protection. Use the category table above for protective
          guidance—not for planning a tan.
        </p>
      </section>

      <section id="sb-uv-danger" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why are UV rays dangerous?
        </h2>
        <p className="mt-3 text-muted-foreground">
          UVA penetrates deeper and contributes to photoaging; UVB drives
          sunburn; UVC is filtered by the atmosphere outdoors. UV can damage
          DNA, raise skin-cancer risk, and harm eyes. Clouds reduce but do not
          remove UV. Damage accumulates over a lifetime.
        </p>
      </section>

      <section id="sb-phototype" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What&apos;s my skin phototype?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Fitzpatrick types are educational labels for typical burning/tanning
          patterns. MED (minimal erythema dose) varies widely even within a
          type—this calculator does not invent personal burn-time multipliers.
        </p>
        <div className={tableClass}>
          <table className="w-full min-w-[24rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Type</th>
                <th className="px-3 py-2 font-semibold">
                  General characteristics
                </th>
              </tr>
            </thead>
            <tbody>
              {PHOTOTYPE_TABLE.map((row) => (
                <tr key={row.type} className="border-b border-border/70">
                  <td className="px-3 py-2 font-medium">{row.type}</td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.characteristics}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          All skin tones can experience UV damage and skin cancer.
        </p>
      </section>

      <section id="sb-how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using the sunbathing calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select weather conditions (context only).</li>
          <li>Enter the local measured UV index.</li>
          <li>Select altitude (illustrative; not re-applied to local UVI).</li>
          <li>Indicate sunscreen use and SPF if applicable.</li>
          <li>Choose Fitzpatrick phototype.</li>
          <li>Optionally enter duration for dose/SED estimates.</li>
          <li>Review risk category and educational notes—not a safe tan timer.</li>
        </ol>
      </section>

      <section id="sb-spf-reverse" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Reverse calculation — what SPF to use?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Standardized SPF is the ratio of UV dose needed to produce erythema
          with sunscreen versus without, under lab conditions focused on UVB.
          It does not equal a real-world exposure-time multiplier. Protection
          depends on amount applied, coverage, reapplication, water/sweat, and
          UVA coverage (broad-spectrum). This calculator will not invent an SPF
          that “allows” a target tanning duration.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>
              SPF = (dose with sunscreen) / (dose without sunscreen)
            </strong>{' '}
            for standardized erythema testing
          </p>
          <p>
            Idealized UVB transmittance ≈ 1/SPF — educational, not a schedule
            for intentional exposure.
          </p>
        </div>
      </section>

      <section id="sb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...SB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
