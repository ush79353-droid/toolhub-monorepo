'use client';

import type { TikTokTimeResult } from './types';

interface Props {
  result: TikTokTimeResult | null;
}

export function TikTokTimeAlternativesResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-2xl border border-dashed border-border bg-muted/20 px-4 py-5 text-sm text-muted-foreground"
        role="status"
      >
        Fix validation errors to see alternatives.
      </div>
    );
  }

  return (
    <div className="space-y-2 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h3 className="text-[15px] font-semibold text-accent">Summary</h3>
      <p className="text-2xl font-semibold tabular-nums text-accent" aria-live="polite">
        {result.yearlyHours} h / year
      </p>
      <p className="text-xs text-muted-foreground">
        Redirecting your estimated TikTok time ({result.dailyLabel}/day).
      </p>
      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
        <li>
          Language: ~{result.languageStudyHoursYear} h toward {result.language}{' '}
          (~{result.languageProgressPercent}% of {result.languageBenchmarkHours}{' '}
          h benchmark)
        </li>
        <li>
          {result.activity}: ~{result.caloriesDaily} kcal/day · ~
          {result.caloriesYearly} kcal/year
        </li>
        <li>
          Content: ~{result.videosDaily} videos/day · ~{result.podcastsDaily}{' '}
          podcasts/day · ~{result.readingPagesDaily} pages/day
        </li>
      </ul>
      <p className="text-[11px] leading-relaxed text-muted-foreground">
        {result.modelNote}
      </p>
      <p className="text-[11px] text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
