'use client';

import { round2 } from './calculation';
import type { SpeakingTimeResult } from './types';

interface Props {
  result: SpeakingTimeResult | null;
  onCopyText?: () => void;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-accent">{value}</dd>
    </div>
  );
}

function SpeedChart({ result }: { result: SpeakingTimeResult }) {
  const maxMin = Math.max(
    ...result.comparisons.map((c) => c.durationSeconds / 60),
    0.01
  );
  return (
    <div
      className="rounded-xl border border-border bg-white px-4 py-3"
      role="img"
      aria-label="Speaking time by speech rate bar chart"
    >
      <p className="text-xs font-semibold text-accent">
        Speaking time by speech rate
      </p>
      <div className="mt-3 space-y-2">
        {result.comparisons.map((c) => {
          const mins = c.durationSeconds / 60;
          const active = c.wpm === result.wpm;
          return (
            <div key={c.wpm} className="flex items-center gap-2 text-[11px]">
              <span className="w-14 shrink-0 text-muted-foreground">
                {c.wpm} WPM
              </span>
              <div className="h-2.5 flex-1 rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${active ? 'bg-accent' : 'bg-accent/40'}`}
                  style={{ width: `${(mins / maxMin) * 100}%` }}
                />
              </div>
              <span className="w-24 shrink-0 text-right text-accent">
                {round2(mins)} min
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SpeakingTimeResults({ result, onCopyText }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter words, time, or paste a speech to estimate speaking duration.
      </div>
    );
  }

  const primary =
    result.mode === 'timeToWords'
      ? `${result.estimatedWordsFloored?.toLocaleString('en-US') ?? 0} words`
      : result.formattedBase;

  const primaryLabel =
    result.mode === 'timeToWords'
      ? 'Estimated word capacity'
      : 'Estimated speaking time';

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/10 px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {primaryLabel}
        </p>
        <p className="mt-1 text-3xl font-bold tracking-tight text-accent">
          {primary}
        </p>
        {result.mode !== 'timeToWords' &&
        result.adjustedDurationSeconds !== result.baseDurationSeconds ? (
          <p className="mt-1 text-sm text-accent">
            Adjusted: {result.formattedAdjusted}
          </p>
        ) : null}
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm sm:grid-cols-2">
        <Metric
          label="Word count"
          value={result.wordCount.toLocaleString('en-US')}
        />
        <Metric label="Speaking speed" value={`${result.wpm} WPM`} />
        <Metric
          label="Base time (seconds)"
          value={String(round2(result.baseDurationSeconds))}
        />
        <Metric
          label="Base time (minutes)"
          value={String(round2(result.baseDurationSeconds / 60))}
        />
        <Metric
          label="Display duration"
          value={result.formattedAdjusted}
        />
        <Metric
          label="Hours"
          value={String(round2(result.adjustedDurationSeconds / 3600))}
        />
      </dl>

      {result.textStats ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm sm:grid-cols-2">
          <Metric
            label="Characters"
            value={String(result.textStats.characterCount)}
          />
          <Metric
            label="Characters (no spaces)"
            value={String(result.textStats.characterCountWithoutSpaces)}
          />
          <Metric
            label="Paragraphs"
            value={String(result.textStats.paragraphCount)}
          />
          <Metric
            label="Avg words / paragraph"
            value={String(round2(result.textStats.avgWordsPerParagraph))}
          />
          {onCopyText ? (
            <div className="sm:col-span-2">
              <button
                type="button"
                className="text-xs font-semibold text-accent underline"
                onClick={onCopyText}
              >
                Copy speech text
              </button>
            </div>
          ) : null}
        </dl>
      ) : null}

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.interpretation}
      </p>

      {result.planner ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="text-xs font-semibold text-accent">Speech planner</p>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            <li>
              Target: {result.planner.targetMinutes} min → ~{' '}
              {result.planner.recommendedWords.toLocaleString('en-US')} words at{' '}
              {result.wpm} WPM
            </li>
            <li>
              Current vs target:{' '}
              {result.planner.wordsDelta >= 0 ? '+' : ''}
              {round2(result.planner.wordsDelta)} words
            </li>
            {result.planner.remainingSeconds != null ? (
              <li>
                Time vs target at current WPM:{' '}
                {result.planner.remainingSeconds >= 0
                  ? `${round2(result.planner.remainingSeconds)} sec remaining`
                  : `${round2(Math.abs(result.planner.remainingSeconds))} sec over`}
              </li>
            ) : null}
            {result.planner.requiredWpm != null ? (
              <li>
                Required speed to fit target: ~{result.planner.requiredWpm} WPM
                {result.wordCount > 0
                  ? ` (to finish ${result.wordCount.toLocaleString('en-US')} words in ${result.planner.targetMinutes} minutes without extra pauses)`
                  : ''}
              </li>
            ) : null}
          </ul>
          {result.planner.warning ? (
            <p className="mt-2 text-xs text-amber-800">{result.planner.warning}</p>
          ) : null}
        </div>
      ) : null}

      <SpeedChart result={result} />

      <div className="overflow-x-auto rounded-xl border border-border bg-white">
        <p className="px-4 pt-3 text-xs font-semibold text-accent">
          Speed comparison ({result.wordCount.toLocaleString('en-US')} words)
        </p>
        <table className="mt-2 w-full min-w-[280px] text-left text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="px-4 py-2 font-medium">Speed</th>
              <th className="px-4 py-2 font-medium">Speaking time</th>
            </tr>
          </thead>
          <tbody>
            {result.comparisons.map((c) => (
              <tr
                key={c.wpm}
                className={
                  c.wpm === result.wpm ? 'bg-accent/5 font-semibold' : ''
                }
              >
                <td className="px-4 py-1.5">{c.wpm} WPM</td>
                <td className="px-4 py-1.5">{c.formatted}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <div className="overflow-x-auto rounded-xl border border-border bg-white">
          <p className="px-4 pt-3 text-xs font-semibold text-accent">
            Words → time @ {result.wpm} WPM
          </p>
          <table className="mt-2 w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="px-4 py-2 font-medium">Words</th>
                <th className="px-4 py-2 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {result.wordsToTimeTable.map((r) => (
                <tr key={r.words}>
                  <td className="px-4 py-1.5">
                    {r.words.toLocaleString('en-US')}
                  </td>
                  <td className="px-4 py-1.5">{r.formatted}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto rounded-xl border border-border bg-white">
          <p className="px-4 pt-3 text-xs font-semibold text-accent">
            Minutes → words @ {result.wpm} WPM
          </p>
          <table className="mt-2 w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="px-4 py-2 font-medium">Time</th>
                <th className="px-4 py-2 font-medium">Words</th>
              </tr>
            </thead>
            <tbody>
              {result.minutesToWordsTable.map((r) => (
                <tr key={r.minutes}>
                  <td className="px-4 py-1.5">{r.minutes} min</td>
                  <td className="px-4 py-1.5">
                    {r.words.toLocaleString('en-US')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
