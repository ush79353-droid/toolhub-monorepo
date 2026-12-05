import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateCircleBlockCount,
  generateMinecraftCircle,
  generateOutlinedCircle,
} from './calculation';
import { MC_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const chartDiameters = [5, 7, 8, 10, 12, 16, 20] as const;

function MiniPattern({ diameter }: { diameter: number }) {
  const mask = generateOutlinedCircle(diameter, 1);
  const text = mask
    .map((row) => row.map((c) => (c ? '█' : '·')).join(''))
    .join('\n');
  return (
    <pre className="overflow-x-auto rounded-lg border border-border bg-muted/20 p-2 font-mono text-[9px] leading-tight text-accent sm:text-[10px]">
      {text}
    </pre>
  );
}

const d10 = generateMinecraftCircle(10, 1);
const d10t2 = generateMinecraftCircle(10, 2);

export function MinecraftCircleGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Minecraft Circle Generator helps players build circular towers,
          lighthouses, arenas, and roofs using square blocks. Minecraft has no
          smooth curves—every shape is a pixel-art approximation—so diameter and
          thickness matter for a clean, symmetrical outline.
        </p>
        <p className="mt-3 text-muted-foreground">
          Enter a diameter and outline thickness to get a live block grid, an
          exact ring block count, and a row-by-row pattern you can follow in
          creative or survival.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/drop-chance-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Drop Chance Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/kd-calculator-killdeath-ratio"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            KD Calculator
          </Link>
          .
        </div>
      </section>

      <section id="mc-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I use the Minecraft circle generator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your circle&apos;s desired diameter in blocks.</li>
          <li>Enter the desired outline thickness.</li>
          <li>Review the generated block pattern in the live grid.</li>
          <li>Check the total number of ring blocks.</li>
          <li>Open the text pattern or use Share / Copy as a build reference.</li>
          <li>Reproduce the circle row by row in your Minecraft world.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Larger diameters look smoother; higher thickness fills toward a solid
          disk. The preview updates as soon as both inputs are valid.
        </p>
      </section>

      <section id="mc-how-make" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to make a circle in Minecraft? — Minecraft circle guide
        </h2>
        <p className="mt-3 text-muted-foreground">
          Minecraft places axis-aligned cubes only. A “circle” is a discrete set
          of blocks whose cell centers lie near a mathematical radius. Builders
          keep left–right and top–bottom symmetry so the shape reads as round
          from above.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Square blocks form stepped curves, not smooth arcs.</li>
          <li>Mirror across both axes (and usually the diagonals).</li>
          <li>Align the bounding width and height to your chosen diameter.</li>
          <li>Place outline first; fill interiors separately if needed.</li>
        </ul>
        <div className={formulaBox}>
          <p className="font-medium">Outline model used here</p>
          <p>
            Outer filled disk of diameter D, minus an inner filled disk of
            diameter max(0, D − 2×thickness), same center. Ring cells = place a
            block. Example: diameter 10, thickness 1 → {d10.blockCount} blocks;
            thickness 2 → {d10t2.blockCount} blocks.
          </p>
        </div>
      </section>

      <section id="mc-templates" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Some Minecraft circle templates: A Minecraft circle chart
        </h2>
        <p className="mt-3 text-muted-foreground">
          Classic Minecraft circle charts list diameters with midpoints and
          mirrored rows. Odd diameters center on a single middle block; even
          diameters center between four middle blocks. The table below uses the
          same algorithm as the generator (thickness 1).
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[20rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Diameter</th>
                <th className={th}>Odd / even</th>
                <th className={th}>Ring blocks (T=1)</th>
              </tr>
            </thead>
            <tbody>
              {chartDiameters.map((d) => (
                <tr key={d}>
                  <td className={td}>{d}</td>
                  <td className={td}>{d % 2 === 0 ? 'Even' : 'Odd'}</td>
                  <td className={td}>
                    {calculateCircleBlockCount(generateOutlinedCircle(d, 1))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-medium text-accent">
              Diameter 8 (even)
            </p>
            <MiniPattern diameter={8} />
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-accent">
              Diameter 9 (odd)
            </p>
            <MiniPattern diameter={9} />
          </div>
        </div>
      </section>

      <section id="mc-tips" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Building tips</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Mark the center (or four-block center for even sizes) first.</li>
          <li>Follow generated rows so opposite sides stay symmetrical.</li>
          <li>Verify the finished outline spans the full diameter.</li>
          <li>Use one block type for a clean silhouette; mix materials later.</li>
          <li>For tall cylinders, stack the same outline each layer.</li>
          <li>Check the pattern on a flat platform before committing a roof.</li>
        </ul>
      </section>

      <section id="mc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...MC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
