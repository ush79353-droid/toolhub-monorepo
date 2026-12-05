import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function ChristmasTreeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          A Christmas tree is the centerpiece of many holiday celebrations.
          Tree size and fullness change how many lights, ribbons, and ornaments
          look balanced. This calculator estimates strand length along a conical
          helix and bauble counts from cone surface area so you can plan before
          you buy.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/salt-dough-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Salt Dough Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/sandbox-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Sandbox Calculator
          </Link>
          .
        </div>
      </section>

      <section id="ct-overview" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Oh Christmas tree — the ultimate Christmas decoration
        </h2>
        <p className="mt-3 text-muted-foreground">
          Natural and artificial trees come in slim and full silhouettes.
          Lighting, ornaments, garlands, and ribbons create the finished look.
          Uniform wrapping and proportional ornament density usually read as
          more polished than random clustering—math helps you aim for that
          balance without claiming one “perfect” style.
        </p>
      </section>

      <section id="ct-how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter foliage height (tip to bottom of branches).</li>
          <li>Enter bottom foliage diameter.</li>
          <li>Choose rotations around the tree or strand spacing.</li>
          <li>Set bauble diameter and density (or a custom count).</li>
          <li>Review strand length and bauble estimates.</li>
          <li>Use the preview as a rough visual cue, not a shopping list.</li>
          <li>Adjust density and wraps to explore denser or sparer looks.</li>
        </ol>
      </section>

      <section id="ct-requirements" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to determine Christmas tree decoration requirements
        </h2>
        <p className="mt-3 text-muted-foreground">
          Larger height and diameter increase surface area and wrapping path
          length. More rotations (or tighter spacing) lengthen lights/ribbons.
          Higher bauble density increases ornament count. Real branch gaps and
          personal taste still matter—treat outputs as estimates.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Cone lateral area:</strong> A = π r √(r² + H²)
          </p>
          <p>
            <strong>Cone volume (approx.):</strong> V = (1/3) π r² H
          </p>
          <p>
            <strong>Strand path:</strong> conical helix arc length from base
            radius r, height H, and N rotations (numerically integrated).
          </p>
          <p>
            <strong>Baubles:</strong> count ≈ density × A; coverage uses circular
            footprints of the bauble diameter (simple estimate).
          </p>
        </div>
      </section>

      <section id="ct-safety" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Putting up Christmas decorations safely
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Use a stable stand and secure the tree.</li>
          <li>Keep away from heaters, fireplaces, and candles.</li>
          <li>Inspect light strings; discard damaged sets.</li>
          <li>Avoid overloaded outlets; prefer indoor-rated decorations indoors.</li>
          <li>Keep pathways clear; supervise children and pets.</li>
          <li>
            For natural trees, maintain water and reduce fire risk as needles dry.
          </li>
        </ul>
      </section>

      <section id="ct-history" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Mini Christmas tree history: the first Christmas tree
        </h2>
        <p className="mt-3 text-muted-foreground">
          Evergreen branches have long been used as decoration. A commonly cited
          early public Christmas tree appears in Riga in 1510; German traditions
          (including associations with Martin Luther’s household candles) helped
          popularize indoor trees. German settlers carried customs to North
          America; royal and cultural adoption later normalized the practice.
          Artificial trees emerged later as practical alternatives. Distinguish
          documented milestones from legends when sharing history.
        </p>
      </section>

      <section id="ct-lighting" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Decorating Christmas trees and lighting
        </h2>
        <p className="mt-3 text-muted-foreground">
          Lights and ribbons can share the same wrapping-length model—this tool
          is decoration-type agnostic. Start near the trunk or base, keep spacing
          even, and work upward. Distribute ornaments by zone, coordinate colors,
          and avoid overloading thin tips. LED sets often run cooler and use less
          energy than older incandescent strings.
        </p>
      </section>

      <section id="ct-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...CT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
