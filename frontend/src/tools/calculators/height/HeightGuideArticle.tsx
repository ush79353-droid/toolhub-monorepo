import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, METHOD_NOTE } from './calculation';
import { HEIGHT_FAQS } from './content';

const related = [
  { slug: 'ideal-weight-calculator', label: 'Ideal Weight Calculator' },
  { slug: 'weight-converter', label: 'Weight Converter' },
  { slug: 'age-calculator', label: 'Age Calculator' },
  { slug: 'height-percentile-calculator', label: 'Height Percentile Calculator' },
  { slug: 'bmi-calculator-for-kids', label: 'BMI Calculator for Kids' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
] as const;

export function HeightGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="height-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Height Calculator
        </h2>
        <p className="mt-3">
          This Height Calculator estimates a child&apos;s potential adult height
          from parental heights and growth-related context. It also converts
          height between metric and US customary units.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{METHOD_NOTE}</p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="height-how-tall" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How Tall Will I Be?
        </h2>
        <p className="mt-3">
          Adult height is largely influenced by genetics; parental height is an
          important predictor. Nutrition, childhood health, hormones, sleep, and
          general wellbeing also affect growth. A child&apos;s adult height may
          land near the mid-parental average, but individuals vary. Boys and
          girls follow different average growth timelines.
        </p>
      </section>

      <section id="height-predict" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Predicting a Child&apos;s Adult Height
        </h2>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Bone age and skeletal maturity
        </h3>
        <p className="mt-2">
          Clinicians may use bone-age X-rays with growth history and parental
          heights to estimate remaining growth. That requires medical imaging
          and professional interpretation — not provided by this calculator.
        </p>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Khamis–Roche method
        </h3>
        <p className="mt-2">
          Khamis–Roche uses current age, sex, height, weight, and parental
          heights with population-specific coefficients. Accuracy depends on the
          reference sample. This page does not implement an unverified
          Khamis–Roche formula.
        </p>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Growth charts
        </h3>
        <p className="mt-2">
          Growth charts compare height-for-age, weight-for-age, and growth
          velocity to reference populations. Percentile shifts over time matter
          more than a single reading. See{' '}
          <a
            href="https://www.cdc.gov/growthcharts/"
            className="font-medium text-primary underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            CDC growth charts
          </a>
          .
        </p>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Simple methods
        </h3>
        <p className="mt-2">
          Mid-parental height — (father + mother ± 13 cm) / 2 — is a convenient
          estimate with an indicative ±8.5 cm band. It is less precise than
          clinical methods that use growth charts or bone age.
        </p>
      </section>

      <section id="height-taller" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Get Taller?
        </h2>
        <p className="mt-3">
          Final adult height is primarily genetic. During growth years, support
          balanced nutrition (including protein and essential nutrients),
          regular activity, adequate sleep, and preventive care. Once growth
          plates close, natural bone-length increase generally stops. Do not
          rely on unproven supplements or “height exercises.” Seek professional
          evaluation for abnormal growth patterns.
        </p>
      </section>

      <section id="height-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...HEIGHT_FAQS]} />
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
