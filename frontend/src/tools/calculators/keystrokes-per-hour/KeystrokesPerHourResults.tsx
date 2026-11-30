'use client';

import {
  formatSpeed,
  formatThousands,
  roundN,
} from './calculation';
import type { KeystrokesPerHourResult } from './types';

interface Props {
  result: KeystrokesPerHourResult | null;
}

export function KeystrokesPerHourResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter a nonnegative WPM, KPM, or KPH value and a keystrokes-per-word
        factor greater than zero.
      </div>
    );
  }

  const { speed } = result;
  const maxBar = Math.max(speed.kpm, speed.kph / 60, 1);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Keystrokes per hour
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {formatThousands(speed.kph)}{' '}
          <span className="text-base font-medium text-muted-foreground">
            KPH
          </span>
        </p>
        <p className="mt-2 text-xs text-muted-foreground">{result.explanation}</p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Words per minute</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatSpeed(speed.wpm)} WPM
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Keystrokes per minute
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatSpeed(speed.kpm)} KPM
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Conversion factor
          </dt>
          <dd className="text-sm tabular-nums text-accent">
            {formatSpeed(result.keystrokesPerWord)} keystrokes / word
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Source field</dt>
          <dd className="text-sm uppercase text-accent">{result.source}</dd>
        </div>
      </dl>

      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <p className="text-xs font-semibold text-accent">
          Additional conversions
        </p>
        <dl className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">
              Keystrokes per second
            </dt>
            <dd className="font-semibold tabular-nums">
              {formatSpeed(result.kps, 4)} KPS
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Words per hour</dt>
            <dd className="font-semibold tabular-nums">
              {formatThousands(result.wordsPerHour)} WPH
            </dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">
          Standardized keystrokes ≠ literal physical key presses on every
          keyboard.
        </p>
        <svg
          viewBox="0 0 280 90"
          className="mt-3 w-full max-w-sm"
          role="img"
          aria-label="KPM versus KPH divided by 60 for scale comparison"
        >
          <rect
            x={50}
            y={18}
            width={(speed.kpm / maxBar) * 200}
            height={20}
            className="fill-accent"
            rx={3}
          />
          <rect
            x={50}
            y={52}
            width={((speed.kph / 60) / maxBar) * 200}
            height={20}
            className="fill-muted-foreground/50"
            rx={3}
          />
          <text x={4} y={32} className="fill-current text-[10px]">
            KPM
          </text>
          <text x={4} y={66} className="fill-current text-[10px]">
            KPH/60
          </text>
        </svg>
        <p className="mt-1 text-xs text-muted-foreground">
          Chart compares KPM with KPH÷60 (same scale)—not raw KPH vs KPM.
        </p>
      </div>

      {result.estimateKeystrokes !== null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Estimated typing output
          </p>
          <p className="mt-1 text-sm tabular-nums text-accent">
            {formatThousands(result.estimateKeystrokes)} keystrokes
            {result.estimateWords !== null
              ? ` · ~${formatThousands(result.estimateWords)} standardized words`
              : ''}
          </p>
        </div>
      ) : null}

      {result.timeHours !== null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Typing time estimate
          </p>
          <p className="mt-1 text-sm font-semibold tabular-nums text-accent">
            {formatSpeed(result.timeHours, 4)} hours
          </p>
          <p className="text-xs text-muted-foreground">
            ≈ {formatSpeed(result.timeMinutes!, 2)} min ·{' '}
            {formatThousands(result.timeSeconds!, 0)} sec
          </p>
        </div>
      ) : null}

      {result.compare ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Session comparison (normalized to KPH)
          </p>
          <dl className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Session A</dt>
              <dd className="font-semibold tabular-nums">
                {formatThousands(result.compare.aKph)} KPH
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Session B</dt>
              <dd className="font-semibold tabular-nums">
                {formatThousands(result.compare.bKph)} KPH
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Difference</dt>
              <dd className="tabular-nums">
                {result.compare.delta >= 0 ? '+' : ''}
                {formatThousands(result.compare.delta)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Improvement</dt>
              <dd className="tabular-nums">
                {result.compare.improvementPercent !== null
                  ? `${roundN(result.compare.improvementPercent, 1)}%`
                  : 'N/A'}{' '}
                · faster: {result.compare.faster}
              </dd>
            </div>
          </dl>
          <svg
            viewBox="0 0 280 80"
            className="mt-2 w-full max-w-sm"
            role="img"
            aria-label="Session A vs B in KPH"
          >
            {(() => {
              const max = Math.max(
                result.compare!.aKph,
                result.compare!.bKph,
                1
              );
              return (
                <>
                  <rect
                    x={50}
                    y={15}
                    width={(result.compare!.aKph / max) * 200}
                    height={18}
                    className="fill-muted-foreground/40"
                    rx={3}
                  />
                  <rect
                    x={50}
                    y={45}
                    width={(result.compare!.bKph / max) * 200}
                    height={18}
                    className="fill-accent"
                    rx={3}
                  />
                  <text x={8} y={28} className="fill-current text-[10px]">
                    A
                  </text>
                  <text x={8} y={58} className="fill-current text-[10px]">
                    B
                  </text>
                </>
              );
            })()}
          </svg>
        </div>
      ) : null}

      {result.targetKph !== null && result.targetGap !== null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">Target progress</p>
          <p className="mt-1 text-sm text-accent">
            Current {formatThousands(speed.kph)} → Target{' '}
            {formatThousands(result.targetKph)} · gap{' '}
            {formatThousands(result.targetGap)}
          </p>
          <svg
            viewBox="0 0 220 24"
            className="mt-2 w-full max-w-xs"
            role="img"
            aria-label="Current KPH versus target"
          >
            <rect
              x={0}
              y={4}
              width={200}
              height={16}
              className="fill-muted"
              rx={4}
            />
            <rect
              x={0}
              y={4}
              width={Math.min(
                200,
                (speed.kph / Math.max(result.targetKph, speed.kph, 1)) * 200
              )}
              height={16}
              className="fill-accent"
              rx={4}
            />
          </svg>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-4 py-3 overflow-x-auto">
        <p className="text-xs font-semibold text-accent">
          Conversion table ({formatSpeed(result.keystrokesPerWord)}{' '}
          keystrokes/word)
        </p>
        <table className="mt-2 w-full min-w-[240px] text-left text-xs">
          <thead>
            <tr className="text-muted-foreground">
              <th className="py-1 pr-2 font-medium">WPM</th>
              <th className="py-1 pr-2 font-medium">KPM</th>
              <th className="py-1 font-medium">KPH</th>
            </tr>
          </thead>
          <tbody>
            {result.conversionTable.map((row) => (
              <tr key={row.wpm}>
                <td className="py-0.5 tabular-nums">{row.wpm}</td>
                <td className="py-0.5 tabular-nums">
                  {formatThousands(row.kpm, 0)}
                </td>
                <td className="py-0.5 tabular-nums font-medium">
                  {formatThousands(row.kph, 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
