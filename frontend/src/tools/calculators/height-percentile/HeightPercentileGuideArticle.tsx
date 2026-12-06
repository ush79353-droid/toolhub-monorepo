import { GuideSectionHeading } from '@/tools/shared/GuideSectionHeading';

export function HeightPercentileGuideArticle() {
  return (
    <article className="space-y-8 text-[15px] leading-relaxed text-foreground/90">
      <section id="introduction" className="scroll-mt-24 space-y-3">
        <GuideSectionHeading>Height Percentile Calculator</GuideSectionHeading>
        <p>
          Estimate length/height-for-age percentiles for infants and young
          children using WHO Child Growth Standards LMS reference data.
          Educational only — not medical advice.
        </p>
      </section>

      <section id="who-lms" className="scroll-mt-24 space-y-3">
        <GuideSectionHeading>WHO LMS</GuideSectionHeading>
        <p>
          WHO 2006 sex-specific L, M, and S tables (RCPCH mirror of WHO2006.csv)
          cover birth through 60 completed months. Percentiles use the LMS
          method with WHO&apos;s restricted z-score beyond ±3 SD.
        </p>
        <p className="rounded-lg border border-border bg-muted/20 px-3 py-2 font-mono text-sm">
          z = ((X/M)^L − 1) / (L × S) &nbsp;·&nbsp; L = 0 → ln(X/M) / S
        </p>
      </section>

      <section id="length-vs-height" className="scroll-mt-24 space-y-3">
        <GuideSectionHeading>Length vs. Height</GuideSectionHeading>
        <p>
          Under 24 completed months, measure recumbent length. At and after 24
          months, use standing height per WHO practice. This calculator labels
          results accordingly but uses the official combined length/height-for-age
          LMS parameters throughout 0–60 months.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-24 space-y-3">
        <GuideSectionHeading>How to Use</GuideSectionHeading>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Select Girl or Boy.</li>
          <li>Enter age in months or years.</li>
          <li>Enter length or height in cm or inches.</li>
          <li>Read the percentile, z-score, comparison text, and WHO chart.</li>
        </ol>
      </section>
    </article>
  );
}