'use client';

import { formatDuration } from './calculation';
import type { WordsPerMinuteResult } from './types';

interface Props {
  result: WordsPerMinuteResult | null;
}

export function WordsPerMinuteResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter a word count and speeds to see speaking and reading estimates.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <PrimaryCard
          label="Estimated speaking time"
          value={result.speakingFormatted ?? '—'}
          sub={`${result.speakingWpm} WPM`}
        />
        <PrimaryCard
          label="Estimated reading time"
          value={result.readingFormatted ?? '—'}
          sub={`${result.readingWpm} WPM`}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric label="Words" value={result.wordCount.toLocaleString()} />
        <Metric
          label="Speak (min)"
          value={
            result.speakingMinutes != null
              ? result.speakingMinutes.toFixed(2)
              : '—'
          }
        />
        <Metric
          label="Read (min)"
          value={
            result.readingMinutes != null
              ? result.readingMinutes.toFixed(2)
              : '—'
          }
        />
        <Metric
          label="Speak − read"
          value={
            result.timeDifferenceSeconds != null
              ? formatDuration(Math.abs(result.timeDifferenceSeconds))
              : '—'
          }
        />
      </div>

      {result.computedWpm != null ? (
        <div className="rounded-xl border border-border bg-accent px-4 py-3 text-white">
          <p className="text-xs uppercase tracking-wide text-white/80">
            Computed WPM
          </p>
          <p className="text-2xl font-semibold tabular-nums">
            {result.computedWpm} WPM
          </p>
        </div>
      ) : null}

      {result.computedWordCount != null ? (
        <div className="rounded-xl border border-border bg-accent px-4 py-3 text-white">
          <p className="text-xs uppercase tracking-wide text-white/80">
            Estimated word count
          </p>
          <p className="text-2xl font-semibold tabular-nums">
            {result.computedWordCount.toLocaleString()} words
          </p>
        </div>
      ) : null}

      {result.advancedSpeakingFormatted ? (
        <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 text-sm text-accent sm:px-4">
          <p className="font-medium">Speech with pause allowance</p>
          <p className="mt-1 text-lg font-semibold tabular-nums">
            {result.advancedSpeakingFormatted}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Base speaking time plus your pause and fixed extras.
          </p>
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[280px] text-left text-sm">
          <caption className="bg-muted/40 px-3 py-2 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Duration at common speeds ({result.wordCount.toLocaleString()}{' '}
            words)
          </caption>
          <thead>
            <tr className="border-t border-border text-xs text-muted-foreground">
              <th className="px-3 py-2 font-medium">Speed</th>
              <th className="px-3 py-2 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {result.comparisonRows.map((row) => (
              <tr key={row.wpm} className="border-t border-border">
                <td className="px-3 py-2 text-accent">{row.wpm} WPM</td>
                <td className="px-3 py-2 tabular-nums font-medium text-accent">
                  {row.formatted}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-muted-foreground">{result.explanation}</p>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}

function PrimaryCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white">
      <p className="text-xs font-medium uppercase tracking-wide text-white/80">
        {label}
      </p>
      <p className="mt-1 text-xl font-semibold tabular-nums sm:text-2xl">
        {value}
      </p>
      <p className="mt-1 text-xs text-white/85">{sub}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}
