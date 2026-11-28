import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SIR_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function SirGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is the infectious disease and epidemic calculator?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        A teaching simulator for how susceptible, infected, and recovered
        compartments evolve in a closed population.
      </p>

      <h2
        id="how-to"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to simulate an infection epidemic (SIR model and more)?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Set population and compartment percentages (must sum to
        100%), choose a disease preset, and simulate over days.
      </p>

      <h2
        id="pandemics"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        SARS-CoV-2, influenza… pandemics vs epidemics
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Presets illustrate teaching R₀ values; they are not calibrated forecasts
        for a specific pandemic wave.
      </p>

      <h2
        id="fighting"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Fighting the infection
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Reducing contacts (β) or shortening infectiousness (raising γ) lowers
        R₀ = β/γ in this model.
      </p>

      <h2
        id="limits"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Limitations of the SIR model
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        No births/deaths, no age structure, no spatial mixing, no waning
        immunity — intentionally simple for teaching.
      </p>

      <div id="sir-faq" className="mt-8">
        <FAQAccordion faqs={[...SIR_FAQS]} />
      </div>
    </article>
  );
}
