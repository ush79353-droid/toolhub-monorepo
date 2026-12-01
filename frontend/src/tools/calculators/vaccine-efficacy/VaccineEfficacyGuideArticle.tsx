import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { VACCINE_EFFICACY_FAQS } from './content';

export function VaccineEfficacyGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="efficacy" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What is efficacy?
        </h2>
        <p>
          Vaccine efficacy is the relative reduction in disease outcomes in a
          vaccinated group versus an unvaccinated group in a controlled setting.
          This tool multiplies a population by a baseline serious-complication
          risk, then applies (1 − efficacy) for the vaccinated count.
        </p>
      </section>

      <section id="how" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          How to use this calculator
        </h2>
        <p>
          Choose a historical brand efficacy, a population preset (or custom
          size), and read before / after / saved counts. The Pfizer +
          high-school (526) example yields 100 → 8 → 92 at 92% efficacy.
        </p>
      </section>

      <section id="limits" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Historical scenario limits
        </h2>
        <p>
          Results assume everyone in the cohort is infected and use early
          trial-era relative efficacy figures. They are not personal medical
          advice and should not be treated as current community risk.
        </p>
      </section>

      <section id="ve-faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQs</h2>
        <FAQAccordion items={[...VACCINE_EFFICACY_FAQS]} />
      </section>
    </div>
  );
}
