import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BABY_COST_FAQS } from './content';

export function BabyCostGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Cost of Having a Baby Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          New parents often need a clear first-year shopping budget before the
          baby arrives. Nursery furniture, feeding gear, bath supplies,
          transportation equipment, and miscellaneous essentials can add up
          quickly—and prices differ by brand, region, and whether you buy new or
          used. This calculator lets you enter the amounts you actually expect to
          spend in each category, convert mixed currencies into one display
          currency, and see category subtotals plus a grand total. Treat the
          result as a personal budget worksheet, not a universal cost of
          parenthood. Related tools:{' '}
          <Link
            href="/tools/diaper-calculator"
            className="text-primary hover:underline"
          >
            Diaper Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          ,{' '}
          <Link
            href="/tools/unit-price-calculator"
            className="text-primary hover:underline"
          >
            Unit Price Calculator
          </Link>
          .
        </p>
      </section>

      <section id="expenses-birth-adulthood" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The baby&apos;s expenses from birth till adulthood
        </h2>
        <p className="mt-3 text-muted-foreground">
          Child-related spending spans far more than the first shopping list.
          Early purchases often include a safe sleep setup, feeding equipment,
          bath and hygiene items, a car seat and stroller, and smaller
          accessories. As the child grows, recurring costs—diapers, formula or
          food, clothing sizes, childcare, healthcare co-pays, activities, and
          education—become a larger share of the household budget.
        </p>
        <p className="mt-3 text-muted-foreground">
          This calculator focuses on the expense lines you enter. It does not
          automatically project every cost from birth through adulthood, and it
          does not invent national averages. Use it to organize initial gear
          purchases; plan recurring budgets separately.
        </p>
      </section>

      <section id="essentials-cost" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How much does it cost to have a baby — the essentials?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Essentials usually fall into five groups that match the calculator:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Nursery</strong> — safe sleep
            surface, bedding, changing setup, and monitoring.
          </li>
          <li>
            <strong className="text-accent">Feeding</strong> — nursing support
            and bottles or other feeding equipment.
          </li>
          <li>
            <strong className="text-accent">Bath</strong> — tub, towels, and
            basic care accessories.
          </li>
          <li>
            <strong className="text-accent">Transportation</strong> — infant car
            seat, stroller or carrier, and a diaper bag.
          </li>
          <li>
            <strong className="text-accent">Other</strong> — pacifiers and
            anything else you consider necessary.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Distinguish must-haves from nice-to-haves before you buy. Compare
          prices, prefer reusable equipment when it stays safe, and skip
          duplicates. Second-hand furniture or clothing can reduce cost when
          safety standards are met—especially never compromise on car seats or
          sleep products that fail current guidance.
        </p>
      </section>

      <section id="keeping-expenses-low" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Keeping the expenses low
        </h2>
        <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          Tip: Write a short essentials list first, then price only those items.
          Delay optional gadgets until after you know what you actually use.
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Compare prices across retailers before purchasing.</li>
          <li>Ask family about safe hand-me-downs for clothing and toys.</li>
          <li>Consider quality second-hand gear where safety allows.</li>
          <li>Avoid buying multiples “just in case” for unused gadgets.</li>
          <li>Plan purchases ahead of baby showers so gifts fill gaps.</li>
          <li>Check product safety guidance and recall lists before use.</li>
          <li>
            Prioritize certified car seats and a firm, flat sleep surface.
          </li>
        </ul>
      </section>

      <section id="how-calculator-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does the cost of having a baby calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select whether you are expecting one child, twins, or triplets (context only).</li>
          <li>Optionally enable the price-range guidance note.</li>
          <li>Enter nursery expenses with currencies as needed.</li>
          <li>Enter feeding expenses.</li>
          <li>Enter bath expenses.</li>
          <li>Enter transportation expenses.</li>
          <li>Enter other expenses.</li>
          <li>Choose the display currency for category totals.</li>
          <li>Review nursery, feeding, bath, transportation, and other subtotals.</li>
          <li>Read the grand total and expense breakdown chart.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Every total is derived from your inputs after converting each line into
          the display currency. Child count never silently multiplies amounts.
        </p>
      </section>

      <section id="related-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/diaper-calculator"
              className="text-primary hover:underline"
            >
              Diaper Calculator
            </Link>{' '}
            — size, quantity, and pack cost planning.
          </li>
          <li>
            <Link
              href="/tools/day-counter"
              className="text-primary hover:underline"
            >
              Day Counter
            </Link>{' '}
            — count days between dates for leave or milestones.
          </li>
          <li>
            <Link
              href="/tools/baby-age-calculator"
              className="text-primary hover:underline"
            >
              Baby Age Calculator
            </Link>{' '}
            — track age in months and days.
          </li>
          <li>
            <Link
              href="/tools/unit-price-calculator"
              className="text-primary hover:underline"
            >
              Unit Price Calculator
            </Link>{' '}
            — compare pack prices per unit.
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...BABY_COST_FAQS]} />
        </div>
      </section>
    </article>
  );
}
