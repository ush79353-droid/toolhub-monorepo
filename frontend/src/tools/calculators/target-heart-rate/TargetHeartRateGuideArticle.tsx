import { SOURCE_NOTE, DISCLAIMER, ZONE_META } from './calculation';

export function TargetHeartRateGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is Target Heart Rate?</h2>
      <p>
        Target heart rate is a training intensity expressed as beats per minute.
        Many coaches use a percentage of heart-rate reserve (Karvonen) rather
        than a percentage of max HR alone.
      </p>
      <h2 id="karvonen">Karvonen Formula</h2>
      <p>{SOURCE_NOTE}</p>
      <h2 id="zones">Intensity Zones</h2>
      <ul>
        {Object.values(ZONE_META).map((z) => (
          <li key={z.label}>
            {z.label} (default midpoint {z.defaultPct}%)
          </li>
        ))}
      </ul>
      <h2 id="limits">Limits</h2>
      <p>{DISCLAIMER}</p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
