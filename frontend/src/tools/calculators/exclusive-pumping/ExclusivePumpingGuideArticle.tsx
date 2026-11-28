import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXCLUSIVE_PUMPING_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function ExclusivePumpingGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is exclusive pumping?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Exclusive pumping means feeding a baby only expressed milk (usually by
        bottle) rather than nursing directly. Parents choose it for latch
        issues, premature birth, measured intake, or personal preference.
      </p>

      <h2
        id="how-to-pump"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to pump breast milk
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Use a well-fitting flange, pump on a sustainable schedule, and store
        milk promptly. Hygiene and correct settings matter more than any single
        calculator estimate.
      </p>

      <h2
        id="advantages"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Advantages of exclusively pumping
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Caregivers can share feeds, intake is measurable, and a freezer stash
        can bridge toward a feeding goal after you stop pumping.
      </p>

      <h2
        id="schedule"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Pumping schedule
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Early weeks often need more sessions; many parents consolidate sessions
        as supply stabilizes. Match your plan to comfort and pediatric guidance.
      </p>

      <h2
        id="how-to-use"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to use the exclusive pumping calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="tips"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Tips to increase your milk supply
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Frequent effective removal, rest, hydration, and lactation support are
        the usual foundations. Avoid unverified supplements as first-line fixes.
      </p>

      <h2
        id="storage"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Where and how to store the breast milk
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Follow current CDC/ABM storage guidance for room temperature,
        refrigerator, and freezer times. Label dates and use oldest milk first.
      </p>

      <div id="exclusive-pumping-faq" className="mt-8">
        <FAQAccordion faqs={[...EXCLUSIVE_PUMPING_FAQS]} />
      </div>
    </article>
  );
}
