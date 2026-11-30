'use client';

import {
  MATH_TOTAL_QUESTIONS,
  OVERALL_QUESTIONS,
  ROUTE_LABELS,
  RW_TOTAL_QUESTIONS,
  type SatScoreResult,
} from './types';

interface Props {
  result: SatScoreResult | null;
}

function Bar({
  label,
  value,
  max,
  suffix,
}: {
  label: string;
  value: number;
  max: number;
  suffix: string;
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div>
      <div className="mb-1 flex justify-between gap-2 text-xs">
        <span className="font-medium text-accent">{label}</span>
        <span className="text-muted-foreground">
          {value}
          {suffix} / {max}
          {suffix}
        </span>
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-full bg-muted"
        role="img"
        aria-label={`${label}: ${value} of ${max}${suffix}`}
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] motion-reduce:transition-none"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function SatScoreResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter module counts or official section scores to see results.
      </div>
    );
  }

  if (result.mode === 'practice' && result.practice) {
    const p = result.practice;
    return (
      <div className="space-y-4" aria-live="polite">
        <div className="rounded-xl border border-border bg-muted/10 px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
            Unofficial practice performance — not an official SAT score
          </p>
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Reading & Writing</dt>
              <dd className="font-semibold text-accent">
                {p.readingWritingCorrect}/{RW_TOTAL_QUESTIONS} (
                {p.readingWritingAccuracy}%)
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Math</dt>
              <dd className="font-semibold text-accent">
                {p.mathCorrect}/{MATH_TOTAL_QUESTIONS} ({p.mathAccuracy}%)
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Total correct</dt>
              <dd className="font-semibold text-accent">
                {p.totalCorrect}/{OVERALL_QUESTIONS}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Overall raw accuracy</dt>
              <dd className="font-semibold text-accent">
                {p.overallAccuracy}%
              </dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-muted-foreground">
            Adaptive notes: RW {ROUTE_LABELS[p.rwRoute]}; Math{' '}
            {ROUTE_LABELS[p.mathRoute]}. Route labels are informational only.
          </p>
        </div>

        <div className="space-y-3 rounded-xl border border-border bg-white px-4 py-4">
          <p className="text-sm font-semibold text-accent">Raw accuracy bars</p>
          <Bar
            label="Reading & Writing accuracy"
            value={p.readingWritingAccuracy}
            max={100}
            suffix="%"
          />
          <Bar
            label="Math accuracy"
            value={p.mathAccuracy}
            max={100}
            suffix="%"
          />
          <Bar
            label="Overall accuracy"
            value={p.overallAccuracy}
            max={100}
            suffix="%"
          />
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-950">
          <p className="font-semibold">Scaled score estimate unavailable</p>
          <p className="mt-1">{p.estimationMethod}</p>
          <p className="mt-2">{p.disclaimer}</p>
          <p className="mt-2">
            Official scoring uses adaptive modules, item difficulty, and
            calibration — two students with the same raw correct count can
            receive different scaled scores.{' '}
            <a
              className="underline"
              href="https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated"
              target="_blank"
              rel="noopener noreferrer"
            >
              How SAT scores are calculated
            </a>
          </p>
        </div>
      </div>
    );
  }

  if (result.mode === 'official' && result.official) {
    const o = result.official;
    return (
      <div className="space-y-4" aria-live="polite">
        <div className="rounded-xl border border-border bg-muted/10 px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            Official score total (exact sum of your entered section scores)
          </p>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Reading and Writing</dt>
              <dd className="font-semibold text-accent">{o.readingWriting} / 800</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">Math</dt>
              <dd className="font-semibold text-accent">{o.math} / 800</dd>
            </div>
            <div className="flex justify-between gap-2 border-t border-border pt-2">
              <dt className="font-medium text-accent">Total SAT Score</dt>
              <dd className="text-lg font-bold text-accent">{o.total} / 1600</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-3 rounded-xl border border-border bg-white px-4 py-4">
          <p className="text-sm font-semibold text-accent">Section score bars</p>
          <Bar
            label="Reading and Writing"
            value={o.readingWriting}
            max={800}
            suffix=""
          />
          <Bar label="Math" value={o.math} max={800} suffix="" />
          <Bar label="Total SAT Score" value={o.total} max={1600} suffix="" />
        </div>
      </div>
    );
  }

  return null;
}
