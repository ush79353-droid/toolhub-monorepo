import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SOBRIETY_FAQS } from './content';

export function SobrietyGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="how" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          How long have I been sober?
        </h2>
        <p>
          Enter the day sobriety began and the date you want to measure against
          (defaults to today). The result shows elapsed calendar years, months,
          and days.
        </p>
      </section>

      <section id="method" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          How the duration is calculated
        </h2>
        <p>
          Dates are treated as civil calendar days (UTC date-only), so daylight
          saving does not change the day count. Duration uses whole-year /
          month / day borrow with month-end handling — for example, January 31
          to March 1 is 1 month and 1 day.
        </p>
      </section>

      <section id="sob-faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQs</h2>
        <FAQAccordion items={[...SOBRIETY_FAQS]} />
      </section>
    </div>
  );
}
