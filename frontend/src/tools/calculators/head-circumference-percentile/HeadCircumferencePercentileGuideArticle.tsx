import { GuideSectionHeading } from '@/tools/shared/GuideSectionHeading';

export function HeadCircumferencePercentileGuideArticle() {
  return (
    <article className="space-y-8 text-[15px] leading-relaxed text-foreground/90">
      <section id="introduction" className="scroll-mt-24 space-y-3">
        <GuideSectionHeading>
          Head Circumference Percentile Calculator
        </GuideSectionHeading>
        <p>
          Estimate head-circumference-for-age percentiles for infants and young
          children using WHO and CDC LMS reference data. Educational only — not
          medical advice.
        </p>
      </section>

      <section id="who-cdc-lms" className="scroll-mt-24 space-y-3">
        <GuideSectionHeading>WHO &amp; CDC LMS</GuideSectionHeading>
        <p>
          WHO 2006 sex-specific L, M, and S tables (RCPCH mirror of WHO2006.csv)
          cover birth through 60 completed months. For ages above 24 through 36
          months the calculator uses CDC HCAGEINF LMS parameters; CDC does not
          publish head-circumference-for-age beyond 36 months, so ages 37–60
          months continue on WHO.
        </p>
        <p className="rounded-lg border border-border bg-muted/20 px-3 py-2 font-mono text-sm">
          z = ((X/M)^L − 1) / (L × S) &nbsp;·&nbsp; L = 0 → ln(X/M) / S
        </p>
      </section>

      <section id="age-bounds" className="scroll-mt-24 space-y-3">
        <GuideSectionHeading>Age Coverage</GuideSectionHeading>
        <p>
          Supported ages are 0–60 completed months (birth to 5 years). Years
          convert as age × 12. Outside that window the calculator shows an error
          instead of extrapolating.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-24 space-y-3">
        <GuideSectionHeading>How to Use</GuideSectionHeading>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Select Girl or Boy.</li>
          <li>Enter age in months or years.</li>
          <li>Enter head circumference in cm or inches.</li>
          <li>Read the percentile, z-score, comparison text, and WHO chart.</li>
        </ol>
      </section>
    </article>
  );
}