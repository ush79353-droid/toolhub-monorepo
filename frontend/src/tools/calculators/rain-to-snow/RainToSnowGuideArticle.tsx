import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RATIO_TABLE, RTS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableClass =
  'mt-4 w-full overflow-x-auto rounded-xl border border-border text-sm';

export function RainToSnowGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Liquid-equivalent precipitation is the water depth if snow melted.
          Multiplying by a snow-to-liquid ratio estimates snowfall depth. Ratios
          vary with temperature, humidity, and crystal type—so results are
          estimates, not guaranteed forecasts.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/rainfall-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Rainfall Calculator
          </Link>
          .
        </div>
      </section>

      <section id="rts-ratio" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Rain to snow ratio
        </h2>
        <p className="mt-3 text-muted-foreground">
          The ratio depends on temperature, humidity, precipitation type,
          atmospheric conditions, and snow crystal characteristics. A common
          approximate snow-to-liquid ratio is 10:1, but storms often differ.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>S = P × R</strong>
          </p>
          <p>S = snowfall depth · P = liquid-equivalent precip · R = ratio</p>
        </div>
      </section>

      <section id="rts-conversion" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Rain to snow conversion
        </h2>
        <p className="mt-3 text-muted-foreground">
          Colder profiles can favor lighter snow (higher R); near-freezing air
          often favors wetter, denser snow (lower R). Humidity and crystal
          structure also matter—temperature alone cannot fix an exact ratio.
        </p>
        <div className={tableClass}>
          <table className="w-full min-w-[24rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">
                  Snow-to-liquid ratio
                </th>
                <th className="px-3 py-2 font-semibold">Interpretation</th>
              </tr>
            </thead>
            <tbody>
              {RATIO_TABLE.map((row) => (
                <tr key={row.ratio} className="border-b border-border/70">
                  <td className="px-3 py-2 tabular-nums">{row.ratio}</td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.meaning}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Illustrative ratios—not strict meteorological classifications.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Example 1:</strong> 10 mm × 10:1 → 100 mm = 10 cm snow
          </p>
          <p>
            <strong>Example 2:</strong> 25 mm × 5:1 → 125 mm = 12.5 cm snow
          </p>
          <p>
            <strong>Example 3:</strong> 15 mm × 20:1 → 300 mm = 30 cm snow
          </p>
        </div>
      </section>

      <section id="rts-forecast" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Is it going to rain or snow today?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use official forecasts for timing and precipitation type. This tool
          only converts a liquid amount you provide with a chosen ratio into an
          estimated snow depth.
        </p>
      </section>

      <section id="rts-temp" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What temperature does rain turn to snow?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Snow forms aloft and may melt or refreeze on the way down. Ground
          temperature is only part of the story—the full atmospheric profile
          controls rain, snow, sleet, or freezing rain. The snow-to-liquid ratio
          likewise depends on that profile, not surface temperature alone.
        </p>
      </section>

      <section id="rts-inch" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many inches of snow are equal to one inch of rain?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Under a 10:1 estimate, 1 inch of liquid ≈ 10 inches of snow. At 5:1 ≈
          5 inches; at 20:1 ≈ 20 inches. Compare scenarios with the calculator’s
          presets.
        </p>
        <div className={calloutClass}>
          How to use: enter liquid precip → pick unit → choose ratio (or custom)
          → review snow → change output unit to compare.
        </div>
      </section>

      <section id="rts-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...RTS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
