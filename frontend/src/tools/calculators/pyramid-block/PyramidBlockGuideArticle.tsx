import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculatePyramidBlocks, buildPyramidLayers } from './calculation';
import { PB_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const layers9 = buildPyramidLayers(9, 5);
const total9 = calculatePyramidBlocks(9, 5);

export function PyramidBlockGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Square stepped pyramids are a classic Minecraft build: each tier is a
          filled square, centered on the one below, with side length reduced by
          two blocks every level. Knowing the block total before you dig saves
          trips and leftover stacks.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/minecraft-stack-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Minecraft Stack Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/minecraft-circle-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Minecraft Circle Generator
          </Link>
          .
        </div>
      </section>

      <section id="pb-rules" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Rules for building a pyramid in Minecraft
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Each layer must be square.</li>
          <li>Every upper layer is smaller than the one below.</li>
          <li>
            Reduce each side by one block on each edge (−2 overall side length).
          </li>
          <li>Center each new layer on the previous one.</li>
          <li>Keep the top tier at least 1×1.</li>
        </ol>
        <div className={calloutClass}>
          Incorrect: skipping the −2 rule or offsetting layers creates lopsided
          steps. Correct: each tier is centered with side B−2(n−1).
        </div>
      </section>

      <section id="pb-dims" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Minecraft pyramid dimensions, height, and total blocks required
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">
            N = Σ (B − 2i)² for i = 0 … H−1
          </p>
          <p>H ≤ ⌊(B + 1)/2⌋ · Layer n side = B − 2(n − 1)</p>
          <p>
            Example base 9 × 9, height 5:{' '}
            {layers9.map((l) => `${l.side}×${l.side}`).join(' + ')} = {total9}{' '}
            blocks.
          </p>
        </div>
      </section>

      <section id="pb-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this pyramid block calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter pyramid height (tiers).</li>
          <li>Enter blocks per side on the base.</li>
          <li>Review total blocks and the layer list.</li>
          <li>Optionally enter an nth tier for that layer&apos;s size.</li>
          <li>Enter inventory to see a recommended pointed pyramid fit.</li>
        </ol>
      </section>

      <section id="pb-build" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to build a pyramid in Minecraft
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Pick a flat build site and mark the square base.</li>
          <li>Fill the first layer completely.</li>
          <li>Find the center; step in one block on each side for the next tier.</li>
          <li>Repeat until the apex (1×1 for a pointed pyramid).</li>
          <li>Keep layers centered to avoid uneven steps.</li>
        </ol>
      </section>

      <section id="pb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
