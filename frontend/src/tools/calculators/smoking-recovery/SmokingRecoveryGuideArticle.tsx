import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SMOKING_RECOVERY_FAQS } from './content';

export function SmokingRecoveryGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="overview" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What this calculator shows
        </h2>
        <p>
          Quitting tobacco starts a staged recovery. This tool maps a quit date
          onto commonly cited withdrawal and disease-risk milestones, and — when
          a country is selected — estimates life-years gained using published
          population models rather than a per-cigarette minute rule of thumb.
        </p>
      </section>

      <section id="withdrawal" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          The first month after quitting
        </h2>
        <p>
          Heart rate often falls within the first day. Anxiety and restlessness
          commonly peak around day three, ease by about two weeks, and usually
          settle by the end of week four (Hughes, Nicotine Tob Res 2007 and
          related cessation reviews). Individual courses vary with dependence
          and support.
        </p>
      </section>

      <section id="years" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Years after quitting
        </h2>
        <p>
          Population studies describe longer-horizon risk shifts: diabetes risk
          approaching never-smoker levels earlier in women (~5 years) than men
          (~10 years), lung-cancer risk roughly halved by ~10 years, heart
          disease risk near baseline by ~15 years, and pancreatic cancer risk
          continuing to fall toward ~20 years. Tooth-loss risk markers use the
          year offsets shown in the results panels.
        </p>
      </section>

      <section id="life-gain" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Life expectancy gain
        </h2>
        <p>
          Life-gain uses Jha et al. (N Engl J Med 2013) age-at-quit bands,
          scaled by pack-year intensity (full benefit at ≥20 pack-years) and
          capped by remaining life expectancy for the selected country from UN
          DESA World Population Prospects 2024. Missing country leaves date
          panels intact and withholds life-gain.
        </p>
      </section>

      <section id="sr-faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQs</h2>
        <FAQAccordion items={[...SMOKING_RECOVERY_FAQS]} />
      </section>
    </div>
  );
}
