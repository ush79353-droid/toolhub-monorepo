import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RPD_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function RecruitmentGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Recruitment Process Duration Calculator helps HR teams estimate
          time spent screening applicants, running interview rounds, and
          handling offer discussions. Staffing allocation at each stage changes
          per-person hours. Related:{' '}
          <Link
            href="/tools/productivity-calculator"
            className="text-primary hover:underline"
          >
            Productivity Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/eight-hour-shift-calculator"
            className="text-primary hover:underline"
          >
            Eight Hour Shift Calculator
          </Link>
          .
        </p>
      </section>

      <section id="step-screening" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Step 1 — Screening
        </h2>
        <p className="mt-3 text-muted-foreground">
          Screening can include skill assessments, CV review, phone screens, and
          other methods. Each method multiplies time per applicant by the number
          of applicants processed that way.
        </p>
        <div className={formulaBox}>
          <p>Total screening minutes = Σ (time × applicants) across methods</p>
          <p>Example: 10 min × 30 CVs = 300 min = 5 hours</p>
          <p>Hours per screening recruiter = screening hours ÷ recruiters</p>
        </div>
      </section>

      <section id="step-interviews" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Step 2 — Interviews
        </h2>
        <p className="mt-3 text-muted-foreground">
          Each round has its own duration and interview count. First-round
          screens often differ from later deep-dives. Interviewer count is
          independent of the number of rounds.
        </p>
        <div className={formulaBox}>
          <p>Round minutes = duration × interviews in that round</p>
          <p>Total interview hours = (sum of round minutes) ÷ 60</p>
          <p>Hours per interviewer = interview hours ÷ interviewers</p>
        </div>
      </section>

      <section id="step-offer" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Step 3 — Offer Discussion
        </h2>
        <p className="mt-3 text-muted-foreground">
          Final-stage work includes reference checks and offer conversations.
          Average time per candidate is the sum of those per-candidate
          durations; total multiplies by candidate count.
        </p>
        <div className={formulaBox}>
          <p>Average per candidate = reference time + offer discussion time</p>
          <p>Total offer hours = average × candidates ÷ 60</p>
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use This Recruitment Process Duration Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter screening times and applicant counts for each method.</li>
          <li>Enter screening recruiters.</li>
          <li>Select interview rounds and fill each round’s duration and count.</li>
          <li>Enter interviewers.</li>
          <li>Enter reference and offer times, candidates, and offer recruiters.</li>
          <li>Review totals and stage per-person hours.</li>
          <li>Share or reset as needed.</li>
        </ol>
        <div className={calloutClass}>
          All inputs convert to minutes before summing. Outputs display in hours.
          Screening, interview, and offer staffing groups stay separate.
        </div>
      </section>

      <section id="recruitment-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...RPD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
