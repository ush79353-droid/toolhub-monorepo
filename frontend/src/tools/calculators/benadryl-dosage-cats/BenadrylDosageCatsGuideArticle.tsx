import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  {
    slug: 'benadryl-dosage-calculator-for-dogs',
    label: 'Benadryl Dosage for Dogs',
  },
  { slug: 'cat-age-calculator', label: 'Cat Age Calculator' },
  { slug: 'cat-bmi-calculator', label: 'Cat BMI Calculator' },
] as const;

export function BenadrylDosageCatsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate a common teaching dose of diphenhydramine for cats from body
          weight, then express it as liquid (12.4 mg/5 mL), 25 mg tablets, or
          12.5 mg chewables. This does not replace a veterinarian.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your cat&apos;s weight in kilograms.</li>
          <li>Read dose in mg and equivalent liquid/tablet amounts.</li>
          <li>Confirm product strength and ask a veterinarian before dosing.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Dose math</h2>
        <div className={formulaClass}>
          dose (mg) ≈ weight (lb) × 1 ≈ weight (kg) × 2.2
        </div>
        <div className={formulaClass}>
          liquid mL = dose ÷ 2.48 &nbsp;(12.4 mg / 5 mL)
        </div>
        <div className={calloutClass}>
          Example: 10 lb cat → 10 mg → ≈4.03 mL at 12.4 mg/5 mL (Omni article
          examples often use 12.5 mg/5 mL → 4 mL).
        </div>
        <div className={warnClass}>
          Anaphylaxis needs emergency veterinary care — Benadryl alone is not
          enough. Avoid gel capsules and combo products.
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related tools</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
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
    </article>
  );
}
