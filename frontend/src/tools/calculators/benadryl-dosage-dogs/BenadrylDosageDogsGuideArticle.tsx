import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  {
    slug: 'cat-benadryl-dosage-calculator',
    label: 'Cat Benadryl Dosage Calculator',
  },
  { slug: 'dog-calorie-calculator', label: 'Dog Calorie Calculator' },
  { slug: 'dog-food-calculator', label: 'Dog Food Calculator' },
] as const;

export function BenadrylDosageDogsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate a common teaching dose of diphenhydramine for dogs from body
          weight, then express it as liquid (12.5 mg/5 mL), 25 mg tablets, or
          12.5 mg chewables. This does not replace a veterinarian.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your dog&apos;s weight in kilograms.</li>
          <li>Read dose in mg and equivalent liquid/tablet amounts.</li>
          <li>Confirm product strength and ask a veterinarian before dosing.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Dose math</h2>
        <div className={formulaClass}>dose (mg) = weight (kg) × 2.2</div>
        <div className={formulaClass}>
          liquid mL = dose ÷ 2.5 &nbsp;(12.5 mg / 5 mL)
        </div>
        <div className={calloutClass}>
          Example: 50 lb ≈ 22.7 kg → ≈50 mg → ≈20 mL liquid, 2×25 mg tablets, or
          4×12.5 mg chewables.
        </div>
        <div className={warnClass}>
          Partial tablets are not automatically safe to split. Frequency is
          commonly every 8–12 hours only under veterinary guidance.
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
