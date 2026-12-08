import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { OSCAR_MARATHON_FAQS } from './content';

const related = [
  { slug: 'star-wars-marathon-calculator', label: 'Star Wars Marathon Calculator' },
  { slug: 'time-duration-calculator', label: 'Time Duration Calculator' },
  { slug: 'hours-calculator', label: 'Hours Calculator' },
  { slug: 'sleep-calculator', label: 'Sleep Calculator' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
] as const;

export function OscarMarathonGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="oscar-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is an Oscar Movie Marathon?
        </h2>
        <p className="mt-3">
          An Oscar movie marathon is a planned sequence of Academy Award–winning
          films watched over hours or days. This calculator helps you pick
          winners, total their runtimes, insert breaks, and spread titles across
          a realistic daily schedule.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="oscar-plan" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Plan an Oscar Movie Marathon
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Choose a focus (Best Picture, acting, directing, or custom).</li>
          <li>Select how many films to include.</li>
          <li>Confirm theatrical runtimes in the catalog.</li>
          <li>Set a daily viewing limit and optional breaks/meals.</li>
          <li>Review the generated day-by-day schedule.</li>
        </ul>
      </section>

      <section id="oscar-how-long" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How Long Does an Oscar Marathon Take?
        </h2>
        <p className="mt-3">
          Total time depends on which winners you select and whether you add
          between-movie or meal breaks. Example (illustrative): three films of
          120, 150, and 90 minutes = 360 minutes of content; two 15-minute
          breaks add 30 minutes → 390 minutes total before meals.
        </p>
      </section>

      <section id="oscar-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Calculate Total Movie Marathon Time
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Total runtime = sum of selected film minutes.</li>
          <li>
            Between-movie breaks = (number of films − 1) × break length when
            enabled.
          </li>
          <li>
            Meal breaks = lunch/dinner minutes × scheduled viewing days.
          </li>
          <li>
            Viewing days ≈ ceil((runtime + between breaks) ÷ effective daily
            capacity).
          </li>
        </ol>
      </section>

      <section id="oscar-organize" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Best Ways to Organize an Oscar Movie Marathon
        </h2>
        <p className="mt-3">
          Try chronological release order, award-category themes, or personal
          favorites. Balance long epics with shorter titles so daily blocks stay
          comfortable.
        </p>
      </section>

      <section id="oscar-tips" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Tips for a Better Movie Marathon
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Use comfortable seating and lighting.</li>
          <li>Plan snacks and meal breaks deliberately.</li>
          <li>Stand and stretch between films.</li>
          <li>Protect sleep on multi-day schedules.</li>
          <li>Keep a simple checklist of selected titles.</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="oscar-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...OSCAR_MARATHON_FAQS]} />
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
