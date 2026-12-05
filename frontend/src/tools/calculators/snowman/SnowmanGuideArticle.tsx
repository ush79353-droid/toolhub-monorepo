import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateSnowmanDimensions,
  calculateSphereVolume,
  resolveRatioParts,
} from './calculation';
import { SNOWMAN_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const parts358 = resolveRatioParts(3, '3-5-8', []);
const dims = calculateSnowmanDimensions({
  ballCount: 3,
  ratioParts: parts358,
  driveDim: 'height',
  driveMeters: 1.5,
});
const vols = dims.map((d) => calculateSphereVolume(d));

export function SnowmanGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Snowman Calculator helps you choose ball counts and diameter
          ratios, estimate sphere volumes and masses from snow density, and
          compare required snow with yard coverage (area × depth). Use{' '}
          <em>Build</em> mode when size is known, or <em>Estimate</em> mode to
          scale a ratio to the snow you have.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/rain-to-snow-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Rain to Snow Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/rainfall-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Rainfall Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/christmas-tree-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Christmas Tree Calculator
          </Link>
          .
        </div>
      </section>

      <section id="snowman-phenomenon" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Snowman-building phenomenon
        </h2>
        <p className="mt-3 text-muted-foreground">
          Building snowmen is a winter tradition that depends as much on snow
          quality as depth. Moisture helps snow stick when rolling; dry powder
          may refuse to pack; icy crusts can make rolling hard. Density and
          temperature shape both construction and how long a figure lasts.
        </p>
      </section>

      <section id="snowman-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this snowman calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Build or Estimate mode.</li>
          <li>Select a snow density preset or enter a custom kg/m³.</li>
          <li>Enter snow depth and area (or compute area from L×W / circle).</li>
          <li>Pick two or three balls and a diameter ratio.</li>
          <li>Drive dimensions from height or a known diameter.</li>
          <li>Review volumes, masses, sufficiency, strength note, and survival band.</li>
        </ol>
      </section>

      <section id="snowman-shape" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Optimal snowman shape: Why is it always spheres?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Rolling packs snow into roughly spherical blobs that stack with a
          wide base. Spheres minimize awkward corners while concentrating mass
          low when the bottom ball is largest. Real contacts flatten a little;
          this model still uses ideal spheres for transparent math.
        </p>
      </section>

      <section id="snowman-proportion" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Mathematically perfect snowman proportion
        </h2>
        <p className="mt-3 text-muted-foreground">
          Ratios such as 1:2:3 or Fibonacci-like 3:5:8 (small→large) are design
          heuristics for visual balance—not universal physical requirements.
        </p>
        <div className={formulaBox}>
          <p>
            If height H is known and parts a:b:c sum to S: D<sub>small</sub> =
            H·a/S, D<sub>mid</sub> = H·b/S, D<sub>large</sub> = H·c/S.
          </p>
          <p className="text-xs">
            Example: 3:5:8 at H = 1.5 m → diameters bottom→top{' '}
            {dims.map((d) => `${(d * 100).toFixed(1)} cm`).join(' · ')}.
          </p>
        </div>
      </section>

      <section id="snowman-snow-type" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Best snow type for building a snowman
        </h2>
        <p className="mt-3 text-muted-foreground">
          Illustrative presets: fresh ~10 kg/m³, damp fresh ~110 kg/m³, settled
          ~260 kg/m³. Moist, packable snow often builds better than dry powder.
          Always treat densities as approximate.
        </p>
      </section>

      <section id="snowman-weight" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Snowman weight and volume calculations
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>Sphere volume:</strong> V = πD³ / 6 = (4/3)πr³
          </p>
          <p>
            <strong>Mass:</strong> m = ρ · V (ρ in kg/m³, V in m³)
          </p>
          <p>
            <strong>Available snow:</strong> V<sub>avail</sub> = Area × Depth
          </p>
        </div>
        <div className={tableWrap}>
          <table className="w-full min-w-[28rem]">
            <thead>
              <tr>
                <th className={th}>Ball (3:5:8, H=1.5 m)</th>
                <th className={th}>Diameter</th>
                <th className={th}>Volume</th>
              </tr>
            </thead>
            <tbody>
              {['Bottom', 'Middle', 'Top'].map((label, i) => (
                <tr key={label}>
                  <td className={td}>{label}</td>
                  <td className={td}>{(dims[i]! * 100).toFixed(1)} cm</td>
                  <td className={td}>{vols[i]!.toFixed(4)} m³</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="snowman-survival" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Snowman&apos;s survival time
        </h2>
        <p className="mt-3 text-muted-foreground">
          Melting depends on air temperature, sun, wind, size, humidity, and
          surface conditions. No single formula from ambient temperature alone
          is trustworthy as a countdown clock—so this calculator reports a
          qualitative band with an uncertainty note.
        </p>
      </section>

      <section id="snowman-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...SNOWMAN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
