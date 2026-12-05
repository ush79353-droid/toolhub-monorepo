import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GRAD_FAQS } from './content';

export function GraduationByBirthdayGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="teaching-stages" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Teaching Stages and Graduation
        </h2>
        <p className="mt-3 text-muted-foreground">
          In the typical US K–12 model, students move from kindergarten through
          Grade 12 before high school graduation. Exact ages at each stage
          depend on birthday, enrollment eligibility, and school progression.
        </p>

        <h3 className="mt-5 text-base font-semibold text-accent">
          Kindergarten
        </h3>
        <p className="mt-2 text-muted-foreground">
          Kindergarten is the first formal stage of the usual K–12 progression.
          Students generally enter around age five, subject to
          jurisdiction-specific eligibility rules and cutoff dates.
        </p>

        <h3 className="mt-5 text-base font-semibold text-accent">
          Elementary School
        </h3>
        <p className="mt-2 text-muted-foreground">
          Elementary school commonly covers kindergarten and Grades 1–5,
          though some districts use different grade bands.
        </p>

        <h3 className="mt-5 text-base font-semibold text-accent">
          Middle School
        </h3>
        <p className="mt-2 text-muted-foreground">
          Middle school commonly includes Grades 6–8. Some systems use junior
          high or different grade configurations.
        </p>

        <h3 className="mt-5 text-base font-semibold text-accent">High School</h3>
        <p className="mt-2 text-muted-foreground">
          High school commonly includes Grades 9–12. Students generally
          graduate after completing Grade 12.
        </p>

        <aside className="mt-4 rounded-xl border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
          Before graduation, students may also need to complete specific
          academic requirements. School-entry age and grade progression help
          estimate timing, but actual graduation requirements depend on the
          school system.
        </aside>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the Graduation Calculator by Birthday
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose your state or district from the list.</li>
          <li>Enter the student&apos;s date of birth.</li>
          <li>Review the applicable school-entry rule shown with the result.</li>
          <li>
            The calculator finds the expected kindergarten fall entry year.
          </li>
          <li>
            It then applies standard K–12 progression to estimate the high
            school graduation year (kindergarten start year + 13).
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Related tools:{' '}
          <Link
            href="/tools/birthday-calculator"
            className="text-primary hover:underline"
          >
            Birthday Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/age-calculator"
            className="text-primary hover:underline"
          >
            Age Calculator
          </Link>
          , and{' '}
          <Link
            href="/tools/half-birthday-calculator"
            className="text-primary hover:underline"
          >
            Half Birthday Calculator
          </Link>
          .
        </p>
      </section>

      <section id="examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Graduation-Year Examples
        </h2>
        <p className="mt-3 text-muted-foreground">
          Texas statute requires children to be age 5 on or before September 1
          to enter kindergarten (Tex. Educ. Code; ECS June 2023 summary).
          Academic years below use fall start years.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Born August 15, 2013 in Texas → turns 5 on August 15, 2018 →
            eligible for fall 2018 kindergarten → estimated graduation year
            2031 (2018 + 13).
          </li>
          <li>
            Born September 2, 2013 in Texas → turns 5 on September 2, 2018 →
            misses the September 1 cutoff → kindergarten fall 2019 → estimated
            graduation year 2032.
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Children born close to a cutoff can graduate in different years even
          when they share a calendar birth year. District-discretion states
          (for example Massachusetts or New York) use a documented fallback
          estimate—always confirm with the local district.
        </p>
        <p className="mt-3 text-muted-foreground">
          Kindergarten entry timing drives the rest of the timeline: delaying
          entry by one year typically shifts high school entry and graduation
          by one year under uninterrupted progression.
        </p>
      </section>

      <section id="grad-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...GRAD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
