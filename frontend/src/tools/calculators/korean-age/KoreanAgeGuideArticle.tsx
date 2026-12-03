import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { KA_FAQS } from './content';

export function KoreanAgeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Korean Age Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Traditional Korean age (세) counts a person as one year old at birth
          and increases every calendar New Year. International age counts only
          completed birthdays. This calculator reports{' '}
          <strong className="text-accent">traditional Korean age</strong> from
          either your birth year or your current international age—and clearly
          separates that cultural convention from legal age after South Korea’s
          June 2023 shift to international age for most official uses.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the Korean age calculator
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          If you select your year of birth
        </h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Your year of birth.</li>
          <li>Confirm or edit the current calendar year.</li>
          <li>Enter your birth year.</li>
          <li>Review traditional Korean age as it updates automatically.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          If you select your current age
        </h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Your current age.</li>
          <li>Enter your current international age.</li>
          <li>Review traditional Korean age (international age + 1).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Reload restores birth-year mode and today’s year. Clear All Changes
          wipes inputs without leaving the page. For exact international age from
          a date of birth, use the{' '}
          <Link
            href="/tools/age-calculator"
            className="text-primary hover:underline"
          >
            Age Calculator
          </Link>{' '}
          or{' '}
          <Link
            href="/tools/chronological-age-calculator"
            className="text-primary hover:underline"
          >
            Chronological Age Calculator
          </Link>
          .
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate Korean age?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Traditional formula:
        </p>
        <p className="mt-2 font-mono text-sm text-accent">
          Korean Age = Current Year − Birth Year + 1
        </p>
        <p className="mt-3 text-muted-foreground">
          Example: current year 2026, birth year 2000 → 2026 − 2000 + 1 ={' '}
          <strong className="text-accent">27</strong> traditional Korean years.
          Someone born in December 2000 may still be internationally 25 in June
          2026, illustrating the gap between systems.
        </p>
      </section>

      <section id="examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculating Korean age — examples
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            2026 and birth year 2005 →{' '}
            <strong className="text-accent">22</strong>
          </li>
          <li>
            2026 and birth year 1995 →{' '}
            <strong className="text-accent">32</strong>
          </li>
          <li>
            2026 and birth year 2010 →{' '}
            <strong className="text-accent">17</strong>
          </li>
          <li>
            International age 24 → traditional Korean age{' '}
            <strong className="text-accent">25</strong>
          </li>
        </ul>
      </section>

      <section id="why-important" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why is age important for Koreans?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Age historically shaped introductions, honorific language, school-year
          cohorts, and social etiquette. Traditional counting made peer groups
          align with the calendar year. Official forms and many laws now use
          international age, but cultural references to traditional age still
          appear in conversation and media. Treat this calculator as a bridge
          between those conventions—not as a substitute for legal age on
          documents.
        </p>
        <figure className="mt-5 overflow-hidden rounded-2xl border border-border bg-muted/20">
          {/* Local original SVG — plain img avoids next/image SVG config requirements */}
          <img
            src="/images/tools/korean-age-culture.svg"
            alt="Stylized illustration of a South Korean cityscape with mountains and a sun motif"
            width={800}
            height={420}
            className="h-auto w-full"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="px-3 py-2 text-xs text-muted-foreground">
            Educational illustration for context—traditional Korean age is a
            cultural counting system, not a travel guide.
          </figcaption>
        </figure>
      </section>

      <section id="korean-age-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...KA_FAQS]} />
        </div>
      </section>
    </article>
  );
}
