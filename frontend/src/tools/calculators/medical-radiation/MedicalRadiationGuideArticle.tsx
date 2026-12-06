import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  ANNUAL_US_AVERAGE_MSV,
  NATURAL_BACKGROUND_MSV,
  REFERENCE_DOSE_ROWS,
} from './dose-catalog';
import { MEDICAL_RADIATION_FAQS } from './content';

export function MedicalRadiationGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is Medical Radiation?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Medical imaging uses ionizing radiation in modalities such as X-ray,
        CT, fluoroscopy, nuclear medicine, and many interventional procedures.
        Effective dose (mSv) summarizes stochastic risk for teaching comparisons
        — it is not an individual&apos;s exact exposure.
      </p>

      <h2
        id="formula"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Formulas and References
      </h2>
      <p className="mt-3 rounded-lg bg-muted/30 px-3 py-2 font-mono text-sm text-accent">
        Total effective dose = dose per exam (mSv) × number of exams
      </p>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Comparisons use reference annual values from the same teaching model:
        US average effective dose about{' '}
        <strong>{ANNUAL_US_AVERAGE_MSV} mSv/year</strong> and natural background
        about <strong>{NATURAL_BACKGROUND_MSV} mSv/year</strong> (article text
        often cites a 3–3.1 mSv/year background range). Preset exam doses follow
        the{' '}
        <a
          href="http://www.xrayrisk.com/calculator/calculator.php"
          rel="noopener noreferrer"
          target="_blank"
        >
          xrayrisk.com
        </a>{' '}
        catalog cited by Omni Calculator&apos;s Medical Radiation tool.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        For whole-year sources including travel and lifestyle, see the{' '}
        <Link href="/tools/radiation-dose-calculator">Radiation Dose Calculator</Link>{' '}
        and{' '}
        <Link href="/tools/flight-radiation-calculator">
          Flight Radiation Calculator
        </Link>
        .
      </p>

      <h2
        id="dose-table"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Typical Effective Doses and Background Equivalents
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Representative averages (not patient-specific). Natural-background
        equivalents describe how long average outdoor exposure might accumulate
        a similar effective dose at ~{NATURAL_BACKGROUND_MSV} mSv/year.
      </p>
      <div className="mt-4 overflow-x-auto rounded-lg border border-border">
        <table className="min-w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            Typical effective radiation doses for selected medical procedures
          </caption>
          <thead className="bg-muted/40">
            <tr>
              <th scope="col" className="px-3 py-2 font-semibold text-accent">
                Target body region
              </th>
              <th scope="col" className="px-3 py-2 font-semibold text-accent">
                Procedure
              </th>
              <th scope="col" className="px-3 py-2 font-semibold text-accent">
                Typical dose (mSv)
              </th>
              <th scope="col" className="px-3 py-2 font-semibold text-accent">
                Natural background equivalent
              </th>
            </tr>
          </thead>
          <tbody>
            {REFERENCE_DOSE_ROWS.map((row, index) => (
              <tr key={`${row.procedure}-${index}`} className="border-t border-border">
                <td className="px-3 py-2 text-foreground/90">
                  {row.region || '\u00a0'}
                </td>
                <td className="px-3 py-2 text-foreground/90">{row.procedure}</td>
                <td className="px-3 py-2 tabular-nums text-foreground/90">
                  {row.doseMSv}
                </td>
                <td className="px-3 py-2 text-foreground/90">
                  {row.backgroundEquivalent}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="faq" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        FAQ
      </h2>
      <FAQAccordion faqs={[...MEDICAL_RADIATION_FAQS]} />
    </article>
  );
}