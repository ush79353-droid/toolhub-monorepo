import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PE_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'percentage-difference-calculator', label: 'Percentage Difference Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'percentage-point-calculator', label: 'Percentage Point Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
] as const;

const table = [
  { t: '100', o: '95', a: '5', p: '5%' },
  { t: '200', o: '190', a: '10', p: '5%' },
  { t: '50', o: '48', a: '2', p: '4%' },
  { t: '343', o: '329', a: '14', p: '4.08%' },
  { t: '80', o: '84', a: '4', p: '5%' },
  { t: '500', o: '490', a: '10', p: '2%' },
  { t: '25', o: '24', a: '1', p: '4%' },
] as const;

export function PercentErrorGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pe-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is the Percent Error?
        </h2>
        <p className="mt-3">
          Percent error compares a measured (observed) value to an accepted
          true value. Absolute error is the raw gap; relative and percent error
          scale that gap by the true value so different experiments can be
          compared.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pe-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Percent Error Formula
        </h2>
        <p className="mt-3">
          % Error = |TV − OV| / |TV| × 100. TV is the true value; OV is the
          observed value. Using |TV| keeps the conventional percent error
          nonnegative when the true value is negative.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="pe-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Calculate Percent Error: An Example
        </h2>
        <p className="mt-3">
          True = 343 m/s, observed = 329 m/s. Absolute error = 14. 14 / 343 ≈
          0.04082. × 100 ≈ 4.08% percent error.
        </p>
      </section>

      <section id="pe-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Percent Error, Margin of Error, and Standard Error
        </h2>
        <p className="mt-3">
          Percent error compares one measurement to a known true value.
          Standard error describes the variability of a sample statistic.
          Margin of error describes uncertainty around a survey estimate,
          often with a confidence level. They answer different questions.
        </p>
      </section>

      <section id="pe-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Practical Examples
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">True</th>
                <th className="py-2 pr-3 font-semibold">Observed</th>
                <th className="py-2 pr-3 font-semibold">|Error|</th>
                <th className="py-2 font-semibold">% Error</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={`${row.t}-${row.o}`} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.t}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.o}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.a}</td>
                  <td className="py-2 tabular-nums">{row.p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pe-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PE_FAQS]} />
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
