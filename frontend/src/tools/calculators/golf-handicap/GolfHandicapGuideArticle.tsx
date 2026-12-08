import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { GOLF_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'average-calculator', label: 'Average Calculator' },
] as const;

export function GolfHandicapGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="golf-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is a Golf Handicap?
        </h2>
        <p className="mt-3">
          A golf handicap measures playing ability so golfers of different
          skill levels can compete fairly. The Handicap Index is portable across
          courses; a Course Handicap adapts that index to a specific set of
          tees.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="golf-course-hcp" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is a Course Handicap?
        </h2>
        <p className="mt-3">
          Course Handicap = Handicap Index × (Slope Rating / 113) + (Course
          Rating − Par), then rounded to the nearest whole number for this
          educational tool.
        </p>
      </section>

      <section id="golf-index" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is a Handicap Index?
        </h2>
        <p className="mt-3">
          A Handicap Index comes from recent Score Differentials. The World
          Handicap System averages a set number of your lowest differentials
          (depending on how many eligible scores you have) and applies the
          published initial adjustments for fewer scores.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="golf-ratings" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Course Rating and Slope Rating
        </h2>
        <p className="mt-3">
          Course Rating estimates a scratch player’s expected score. Slope
          Rating (standard 113) expresses relative difficulty for a bogey
          golfer versus a scratch golfer on those tees.
        </p>
      </section>

      <section id="golf-pcc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Playing Condition Adjustment
        </h2>
        <p className="mt-3">
          Playing Conditions Calculation (PCC) can nudge differentials when an
          entire day’s scoring is unusually easy or hard. Enter the PCC your
          club or association published for that round (often 0).
        </p>
      </section>

      <section id="golf-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How Is a Golf Handicap Calculated?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Record eligible scores with course and slope ratings.</li>
          <li>Compute Score Differentials (pair 9-hole rounds when needed).</li>
          <li>Select the required lowest differentials from the WHS table.</li>
          <li>Average them, apply any initial adjustment, round to 1 decimal.</li>
          <li>Cap at the maximum Handicap Index of 54.0.</li>
        </ol>
      </section>

      <section id="golf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...GOLF_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
