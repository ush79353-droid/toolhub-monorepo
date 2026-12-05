import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateFinalCandyQuantity,
  calculateRequiredPacks,
  generateNeedResult,
} from './calculation';
import { TOT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const example = generateNeedResult({
  visitors: 100,
  decoration: 'generally',
  weather: 'pleasant',
  piecesPerChild: 2,
  candyType: 'mixed',
  reservePercent: 10,
  budgetPerChild: 1.5,
  packPrice: 8,
  piecesPerPack: 40,
  currency: 'USD',
});

export function TrickOrTreatGuideArticle() {
  const { finalPieces } = calculateFinalCandyQuantity(200, 10);
  const packs = calculateRequiredPacks(finalPieces, 40);

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Trick-or-treating sends costumed kids door to door for wrapped treats.
          This calculator helps you estimate pieces to buy from an expected
          visitor count, or approximate how many pieces already sit in a bowl—so
          you can plan packs and budget without guessing blindly.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/christmas-countdown-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Christmas Countdown Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/easter-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Easter Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/snowman-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Snowman Calculator
          </Link>
          .
        </div>
      </section>

      <section id="tot-history" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          A brief history of trick-or-treating
        </h2>
        <p className="mt-3 text-muted-foreground">
          Modern door-to-door candy customs grew from older autumn and All
          Hallows traditions—guising, souling, and community visits—later
          reshaped in North America into costume nights with commercially
          wrapped candy. Origins are layered and debated; treat historical
          sketches as cultural context, not a single proven origin story.
        </p>
      </section>

      <section id="tot-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How this calculator works
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong>Need mode:</strong> set visitors and pieces per child, add an
          optional reserve %, then compute packs = ceil(final ÷ pieces per pack)
          and purchase cost.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong>Container mode:</strong> enter bowl/box volume (or dimensions),
          candy size, and packing %, then floor the estimated piece count—or
          enter a measured count to override.
        </p>
        <div className={formulaBox}>
          <p>C = N × P · R = C × (B/100) · F = ceil(C + R)</p>
          <p>Packs = ceil(F / Q) · Cost = Packs × pack price</p>
          <p className="text-xs">
            Example: 100 × 2 = 200; +10% → F = {finalPieces}; Q = 40 → {packs}{' '}
            packs; cost = {example.currency}{' '}
            {example.totalPurchaseCost.toFixed(2)}.
          </p>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Decoration and weather fields are labels for your notes—they do not
          silently multiply attendance.
        </p>
      </section>

      <section id="tot-numbers" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Halloween in numbers — facts and trivia
        </h2>
        <p className="mt-3 text-muted-foreground">
          Halloween falls on October 31 in many places that celebrate it.
          Costumes, porch lights, and candy bowls vary by neighborhood and year.
          Retail spending and participation figures change with surveys—this page
          does not invent current statistics; check primary sources if you need
          official numbers.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Estimate visitors from past years on your block.</li>
          <li>Prefer individually wrapped treats for hygiene.</li>
          <li>Keep a small reserve for late rush hours.</li>
          <li>Organize candy into easy-to-hand portions.</li>
        </ul>
      </section>

      <section id="tot-science" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Science this Halloween up! Holiday-themed experiments
        </h2>
        <p className="mt-3 text-muted-foreground">
          Safe, kitchen-friendly ideas (adult supervision for younger kids):
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Candy dissolve race in water vs oil (observe solubility).</li>
          <li>Pumpkin float/sink and seed counting.</li>
          <li>Static “ghost hair” with a balloon (dry hair/clothes).</li>
          <li>Density tower with colored sugar water layers.</li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Avoid unsafe chemical mixtures, open flames without care, and choking
          hazards for young children.
        </p>
      </section>

      <section id="tot-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TOT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
