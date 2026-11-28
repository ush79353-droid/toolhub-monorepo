import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GIR_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function GirGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is glucose infusion rate?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        GIR expresses how much glucose a patient receives from IV dextrose per
        kilogram per minute — commonly used in neonatal and pediatric care.
      </p>

      <h2
        id="formula"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        GIR formula
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="examples"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Worked examples
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        D10W at 6 mL/hr for a 2 kg infant: (10 × 10 × 6) / (60 × 2) = 5 mg/kg/min.
        Equal D10 streams of 3 mL/hr each on the same infant also total 5.
      </p>

      <div id="gir-faq" className="mt-8">
        <FAQAccordion faqs={[...GIR_FAQS]} />
      </div>
    </article>
  );
}
