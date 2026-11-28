import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RING_SIZE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function RingSizeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2 id="introduction" className="text-xl font-bold tracking-tight text-accent sm:text-2xl">
        Ring Size Converter – International Ring Size Chart &amp; Calculator
      </h2>
      <p className={p}>
        Convert between inside diameter, circumference, and regional ring labels
        (US/CA, UK/AU, EU/ISO, FR, DE, JP, CH) using a documented ISO-style chart.
        Retailers may differ — treat equivalents as approximate.
      </p>

      <h2 id="what" className={h2}>What Is a Ring Size Converter?</h2>
      <p className={p}>
        A tool that maps physical inside measurements to international size codes
        and back again.
      </p>

      <h2 id="how" className={h2}>How Does a Ring Size Converter Work?</h2>
      <p className={p}>
        It uses C = πD for geometry, then finds the nearest chart row for regional
        labels.
      </p>

      <h2 id="measure" className={h2}>How to Measure Your Ring Size</h2>
      <p className={p}>
        Prefer a ring that already fits, or measure the finger at a typical time of
        day with a soft tape.
      </p>

      <h2 id="mm" className={h2}>How to Measure Ring Size in Millimeters</h2>
      <p className={p}>
        Record inside diameter or circumference in mm — this converter looks up mm
        internally.
      </p>

      <h2 id="dia" className={h2}>How to Measure Ring Diameter</h2>
      <p className={p}>
        Measure the inside opening straight across the center (not including the
        metal thickness).
      </p>

      <h2 id="circ" className={h2}>How to Measure Ring Circumference</h2>
      <p className={p}>
        Wrap a strip around the finger (or along the inside of a ring) and measure
        that length.
      </p>

      <h2 id="vs" className={h2}>Ring Diameter vs. Ring Circumference</h2>
      <p className={p}>
        They describe the same circle: C = πD. Either can drive the chart lookup.
      </p>

      <h2 id="formula" className={h2}>Ring Size Conversion Formula</h2>
      <p className={p}>
        Geometry: C = πD. Regional sizes come from the reference table, not a single
        global algebraic formula.
      </p>

      <h2 id="d2c" className={h2}>How to Convert Diameter to Circumference</h2>
      <p className={p}>C = π × D. Example: 18 mm → ≈ 56.55 mm.</p>

      <h2 id="c2d" className={h2}>How to Convert Circumference to Diameter</h2>
      <p className={p}>D = C / π. Example: 62.83 mm → ≈ 20 mm.</p>

      <h2 id="intl" className={h2}>International Ring Size Conversion Chart</h2>
      <p className={p}>
        The interactive table lists Ø, circumference, US/CA, UK/AU, EU, and JP for
        each chart row.
      </p>

      <h2 id="us" className={h2}>US Ring Size Chart</h2>
      <p className={p}>
        Numeric sizes with quarter steps from 3 to 13 on this Omega chart.
      </p>

      <h2 id="uk" className={h2}>UK Ring Size Chart</h2>
      <p className={p}>
        Letter sizes (with halves) shared here with Australian retail letter codes.
      </p>

      <h2 id="eu" className={h2}>European Ring Size Chart</h2>
      <p className={p}>
        EU/ISO labels are nominal inner circumference in millimeters (rounded).
      </p>

      <h2 id="fr" className={h2}>French Ring Size Chart</h2>
      <p className={p}>
        On this chart, French labels follow the same rounded circumference as EU/ISO.
      </p>

      <h2 id="de" className={h2}>German Ring Size Chart</h2>
      <p className={p}>
        German size is shown as nominal diameter in mm (0.5 mm steps).
      </p>

      <h2 id="jp" className={h2}>Japanese Ring Size Chart</h2>
      <p className={p}>
        Japanese numeric sizes are mapped from published equivalences — not equal to
        US numbers.
      </p>

      <h2 id="ch" className={h2}>Swiss Ring Size Chart</h2>
      <p className={p}>
        Swiss size here uses circ_mm − 40 (common CH retail offset).
      </p>

      <h2 id="us-uk" className={h2}>US to UK Ring Size Conversion</h2>
      <p className={p}>Example on this chart: US 7 → UK N½.</p>

      <h2 id="us-eu" className={h2}>US to European Ring Size Conversion</h2>
      <p className={p}>
        Convert via diameter → rounded circumference EU label.
      </p>

      <h2 id="uk-us" className={h2}>UK to US Ring Size Conversion</h2>
      <p className={p}>Select UK/AU known size to read US/CA from the same row.</p>

      <h2 id="jp-us" className={h2}>Japanese to US Ring Size Conversion</h2>
      <p className={p}>Example: JP 14 → US 7 on this table.</p>

      <h2 id="home" className={h2}>How to Measure Ring Size at Home</h2>
      <p className={p}>
        Use a ring gauge if available; otherwise diameter of a fitting ring or soft
        tape circumference.
      </p>

      <h2 id="owned" className={h2}>How to Measure a Ring You Already Own</h2>
      <p className={p}>
        Place the ring on a ruler and read inside diameter carefully at the widest
        inside span.
      </p>

      <h2 id="string" className={h2}>Ring Size Measurement Using a String</h2>
      <p className={p}>
        Wrap without compressing, mark, measure as circumference, then convert.
      </p>

      <h2 id="tape" className={h2}>Ring Size Measurement Using Measuring Tape</h2>
      <p className={p}>
        A soft tailor’s tape around the finger is more consistent than a metal tape.
      </p>

      <h2 id="fit" className={h2}>How Tight Should a Ring Fit?</h2>
      <p className={p}>
        Comfortable at the base, able to pass the knuckle with mild resistance.
      </p>

      <h2 id="between" className={h2}>What to Do If You&apos;re Between Ring Sizes</h2>
      <p className={p}>
        Review Δmm to the nearest chart size; consider band width and seasonal
        swelling.
      </p>

      <h2 id="countries" className={h2}>Do Ring Sizes Differ Between Countries?</h2>
      <p className={p}>
        Yes — codes differ even when the underlying millimeters are similar.
      </p>

      <h2 id="gender" className={h2}>Are Men&apos;s and Women&apos;s Ring Sizes Different?</h2>
      <p className={p}>
        Systems are typically shared; average preferred sizes differ by wearer, not
        by a separate formula here.
      </p>

      <h2 id="width" className={h2}>Does Ring Width Affect Fit?</h2>
      <p className={p}>
        Wider bands often feel tighter — many people choose a slightly larger size.
      </p>

      <h2 id="engagement" className={h2}>How to Choose an Engagement Ring Size</h2>
      <p className={p}>
        Measure accurately, consider stacking bands, and confirm with a jeweler when
        possible.
      </p>

      <h2 id="wedding" className={h2}>How to Choose a Wedding Ring Size</h2>
      <p className={p}>
        Size for the finger and band width you will wear daily, not a temporary
        swollen measurement.
      </p>

      <h2 id="mistakes" className={h2}>Common Ring Sizing Mistakes</h2>
      <p className={p}>
        Measuring cold fingers, confusing outside diameter with inside, and treating
        charts as exact across brands.
      </p>

      <h2 id="tips" className={h2}>Tips for Accurate Ring Measurements</h2>
      <p className={p}>
        Measure more than once, use mm, and re-check before ordering precious metal.
      </p>

      <h2 id="related" className={h2}>Related Calculators</h2>
      <p className={p}>
        Try the <Link href="/tools/glove-size-calculator">Glove Size Calculator</Link>,{' '}
        <Link href="/tools/hat-size-calculator">Hat Size Calculator</Link>, or{' '}
        <Link href="/tools/belt-size-calculator">Belt Size Calculator</Link>. Related
        cards load from the live catalog.
      </p>

      <h2 id="ring-size-faq" className={h2}>Frequently Asked Questions</h2>
      <div className="not-prose mt-4">
        <FAQAccordion faqs={[...RING_SIZE_FAQS]} />
      </div>
    </article>
  );
}
