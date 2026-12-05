import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HG_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function HairGrowthGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Hair Growth Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planning tool that estimates how much hair length
        may change under a constant growth rate you enter, including future
        length, time to a target, optional haircut planning, and a simple
        timeline. It is not a medical prediction.
      </p>

      <h2 id="how-fast" className={h2}>
        How Fast Does Hair Grow?
      </h2>
      <p className={p}>
        A commonly cited illustrative average for scalp hair is about 1 cm per
        month (~0.5 in/month). Your rate may be slower or faster—measure when
        you can.
      </p>

      <h2 id="per-day" className={h2}>
        Average Hair Growth Per Day
      </h2>
      <pre className={pre}>{`At 1 cm/month ≈ 1 / 30.436875 ≈ 0.0329 cm/day`}</pre>

      <h2 id="per-week" className={h2}>
        Average Hair Growth Per Week
      </h2>
      <pre className={pre}>{`Weekly ≈ daily × 7`}</pre>

      <h2 id="per-month" className={h2}>
        Average Hair Growth Per Month
      </h2>
      <p className={p}>
        Enter cm/month (or convert). Average months use 365.2425/12 days for
        rate math—not every calendar month’s exact length.
      </p>

      <h2 id="per-year" className={h2}>
        Average Hair Growth Per Year
      </h2>
      <pre className={pre}>{`Annual ≈ monthly × 12  (or use cm/year as the rate unit)`}</pre>

      <h2 id="cycle" className={h2}>
        Understanding the Hair Growth Cycle
      </h2>
      <p className={p}>
        Follicles cycle through growth, transition, rest, and shedding. Not all
        hairs are in the same phase at once, which is why shedding can be normal
        while overall length still increases.
      </p>

      <h2 id="anagen" className={h2}>
        Anagen — Hair Growth Phase
      </h2>
      <p className={p}>
        Active shaft production. Longer anagen generally allows longer hair
        before a follicle rests.
      </p>

      <h2 id="catagen" className={h2}>
        Catagen — Transition Phase
      </h2>
      <p className={p}>
        A short transitional stage when growth slows and the follicle begins to
        regress.
      </p>

      <h2 id="telogen" className={h2}>
        Telogen — Resting Phase
      </h2>
      <p className={p}>
        The follicle rests; the hair may remain in place before shedding.
      </p>

      <h2 id="exogen" className={h2}>
        Exogen — Hair Shedding
      </h2>
      <p className={p}>
        The phase when a resting hair is released. Sudden heavy shedding warrants
        clinical advice—not calculator tweaks alone.
      </p>

      <h2 id="factors" className={h2}>
        What Factors Influence Hair Growth?
      </h2>
      <p className={p}>
        Genetics, age, hormones, nutrition, medical conditions, medications, and
        scalp/care practices can all matter. This tool only multiplies rate ×
        time.
      </p>

      <h2 id="genetics" className={h2}>
        How Genetics Affects Hair Growth
      </h2>
      <p className={p}>
        Genetic background influences density, texture, and typical maximum
        length potential. Calculators cannot read your genome.
      </p>

      <h2 id="age" className={h2}>
        The Role of Age in Hair Growth
      </h2>
      <p className={p}>
        Hair traits often change across the lifespan. Update your measured rate
        rather than assuming a fixed age formula.
      </p>

      <h2 id="nutrition" className={h2}>
        The Role of Nutrition in Hair Health
      </h2>
      <p className={p}>
        Balanced nutrition supports hair health generally; this calculator does
        not diagnose deficiency or recommend supplements.
      </p>

      <h2 id="hormones" className={h2}>
        Hair Growth and Hormonal Changes
      </h2>
      <p className={p}>
        Hormonal shifts can affect shedding or growth patterns. Seek medical care
        for concerning changes.
      </p>

      <h2 id="retention" className={h2}>
        Differences Between Hair Growth and Hair Length Retention
      </h2>
      <p className={p}>
        Follicles can grow while ends break off. Visible length tracks retention,
        not growth alone.
      </p>

      <h2 id="measure-length" className={h2}>
        How to Measure Your Hair Length
      </h2>
      <p className={p}>
        Measure from a fixed scalp landmark to the ends (or along the shaft for
        curls) with consistent tension and the same reference point.
      </p>

      <h2 id="measure-rate" className={h2}>
        How to Measure Your Hair Growth Rate
      </h2>
      <p className={p}>
        Record length at two dates weeks or months apart: rate ≈ Δlength / Δtime.
        Enter that rate here.
      </p>

      <h2 id="future" className={h2}>
        How to Estimate Future Hair Length
      </h2>
      <pre className={pre}>{`L_final = L_current + R × T`}</pre>

      <h2 id="time-target" className={h2}>
        How to Calculate Time to a Target Length
      </h2>
      <pre className={pre}>{`T = (L_target − L_current) / R
If L_target ≤ L_current → already reached (T = 0)`}</pre>

      <h2 id="units" className={h2}>
        Hair Growth Measurement Units
      </h2>
      <pre className={pre}>{`1 cm = 10 mm
1 in = 2.54 cm
1 ft = 12 in
1 m = 100 cm`}</pre>

      <h2 id="formula" className={h2}>
        Hair Growth Formula Explained
      </h2>
      <p className={p}>
        Internally, rates normalize to cm/day using average-month/year day
        counts, then multiply by duration in days. Display units convert only at
        the end.
      </p>

      <h2 id="examples" className={h2}>
        Hair Growth Calculation Examples
      </h2>
      <pre className={pre}>{`10 cm now + 1 cm/month × 6 months → 16 cm
Target 25 cm → remaining 15 cm → ≈ 15 avg months`}</pre>

      <h2 id="vary" className={h2}>
        Why Hair Growth Estimates Vary
      </h2>
      <p className={p}>
        Different rates, breakage, curls vs straight measurement, and haircuts
        change outcomes even when “growth” continues.
      </p>

      <h2 id="haircuts" className={h2}>
        Haircut Planning and Length Retention
      </h2>
      <pre className={pre}>{`Net ≈ gross growth − (haircut count × length removed)
Count = floor(duration / interval)`}</pre>

      <h2 id="breakage" className={h2}>
        Understanding Hair Breakage
      </h2>
      <p className={p}>
        Mechanical or chemical damage shortens ends. Optional haircut removal is
        not a full breakage model.
      </p>

      <h2 id="myths" className={h2}>
        Common Hair Growth Myths
      </h2>
      <p className={p}>
        Cutting does not accelerate follicle growth; products rarely override
        genetics; calculators cannot guarantee waist-length outcomes.
      </p>

      <h2 id="tips" className={h2}>
        Tips for Maintaining Healthy Hair
      </h2>
      <p className={p}>
        Gentle handling, protective styles as appropriate, and avoiding excessive
        heat/chemical stress support retention. Individual medical advice belongs
        with clinicians.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Hair Growth Calculators
      </h2>
      <p className={p}>
        Constant-rate math ignores cycle shifts, illness, and breakage unless you
        model them yourself. Treat outputs as planning estimates.
      </p>

      <h2 id="hg-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...HG_FAQS]} />
      </div>
    </article>
  );
}
