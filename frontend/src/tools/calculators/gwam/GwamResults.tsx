'use client';

import { formatDurationParts, roundN } from './calculation';
import { TIME_UNIT_LABELS, WORD_MODE_LABELS, type GwamResult } from './types';

interface Props {
  result: GwamResult | null;
}

export function GwamResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter total words (or characters) and a typing time greater than zero.
      </div>
    );
  }

  const duration = formatDurationParts(result.minutes);
  const gwamDisplay = roundN(result.gwam, 2);
  const wpsDisplay = roundN(result.wordsPerSecond, 2);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Gross words per minute (GWAM)
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {gwamDisplay}{' '}
          <span className="text-base font-medium text-muted-foreground">
            words/min
          </span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {WORD_MODE_LABELS[result.wordMode]} · before error adjustment
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">
            {result.wordMode === 'actual'
              ? 'Total words typed'
              : 'Standardized words (chars÷5)'}
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.wordMode === 'actual'
              ? result.wordsForCalc
              : roundN(result.wordsForCalc, 2)}
            {result.wordMode === 'standard5' &&
            result.totalCharactersEntered != null
              ? ` (${result.totalCharactersEntered} chars)`
              : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Typing time</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.timeValue} {TIME_UNIT_LABELS[result.timeUnit]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Converted duration</dt>
          <dd className="text-sm tabular-nums text-accent">
            {roundN(result.minutes, 4)} min · {duration.label}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Words per second</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {wpsDisplay} words/sec
          </dd>
        </div>
      </dl>

      {result.showAccuracy ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Typing accuracy (word-level)
          </p>
          <dl className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Gross speed</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {gwamDisplay} GWAM
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Net speed</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {result.netWpm !== null
                  ? `${roundN(result.netWpm, 2)} WPM`
                  : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Word-level accuracy
              </dt>
              <dd className="font-semibold tabular-nums text-accent">
                {result.accuracyPercent !== null
                  ? `${roundN(result.accuracyPercent, 2)}%`
                  : 'N/A'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Uncorrected word errors
              </dt>
              <dd className="tabular-nums text-accent">{result.errors}</dd>
            </div>
          </dl>
          {result.netWpm !== null && result.gwamMinusNet !== null ? (
            <>
              <svg
                viewBox="0 0 280 90"
                className="mt-3 w-full max-w-sm"
                role="img"
                aria-label="Gross vs Net WPM bars"
              >
                <rect
                  x={60}
                  y={18}
                  width={Math.min(200, (result.gwam / Math.max(result.gwam, result.netWpm, 1)) * 180)}
                  height={20}
                  className="fill-accent"
                  rx={3}
                />
                <rect
                  x={60}
                  y={52}
                  width={Math.min(200, (result.netWpm / Math.max(result.gwam, result.netWpm, 1)) * 180)}
                  height={20}
                  className="fill-muted-foreground/50"
                  rx={3}
                />
                <text x={4} y={32} className="fill-current text-[10px]">
                  Gross
                </text>
                <text x={4} y={66} className="fill-current text-[10px]">
                  Net
                </text>
              </svg>
              <p className="mt-1 text-xs text-muted-foreground">
                Gross − Net ≈ {roundN(result.gwamMinusNet, 2)} WPM (word-error
                model).
              </p>
            </>
          ) : null}
        </div>
      ) : null}

      {result.targetGwam !== null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">Target GWAM planner</p>
          <p className="mt-1 text-sm text-accent">
            Current {gwamDisplay} → Target {roundN(result.targetGwam, 2)}
            {result.speedDifference !== null
              ? ` · Δ ${roundN(result.speedDifference, 2)}`
              : ''}
            {result.improvementPercent !== null
              ? ` · ${roundN(result.improvementPercent, 1)}% change required`
              : result.gwam === 0
                ? ' · percentage N/A at zero current speed'
                : ''}
          </p>
          <svg
            viewBox="0 0 220 24"
            className="mt-2 w-full max-w-xs"
            role="img"
            aria-label="Current vs target speed"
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
                (result.gwam / Math.max(result.targetGwam, result.gwam, 1)) *
                  200
              )}
              height={16}
              className="fill-accent"
              rx={4}
            />
          </svg>
          <p className="mt-1 text-xs text-muted-foreground">
            Speed comparison only—not a training guarantee.
          </p>
        </div>
      ) : null}

      {result.estimateMinutes !== null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Typing time estimate
          </p>
          <p className="mt-1 text-sm font-semibold tabular-nums text-accent">
            {roundN(result.estimateMinutes, 2)} minutes
          </p>
          <p className="text-xs text-muted-foreground">
            ≈ {formatDurationParts(result.estimateMinutes).label}
            {result.estimateSeconds != null
              ? ` (${roundN(result.estimateSeconds, 0)} sec)`
              : ''}
          </p>
        </div>
      ) : null}

      {result.compare ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Session comparison
          </p>
          <dl className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Session A GWAM</dt>
              <dd className="font-semibold tabular-nums">
                {roundN(result.compare.aGwam, 2)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Session B GWAM</dt>
              <dd className="font-semibold tabular-nums">
                {roundN(result.compare.bGwam, 2)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Difference</dt>
              <dd className="tabular-nums">
                {result.compare.delta >= 0 ? '+' : ''}
                {roundN(result.compare.delta, 2)}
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
            aria-label="Session A vs B GWAM"
          >
            {(() => {
              const max = Math.max(
                result.compare!.aGwam,
                result.compare!.bGwam,
                1
              );
              return (
                <>
                  <rect
                    x={50}
                    y={15}
                    width={(result.compare!.aGwam / max) * 200}
                    height={18}
                    className="fill-muted-foreground/40"
                    rx={3}
                  />
                  <rect
                    x={50}
                    y={45}
                    width={(result.compare!.bGwam / max) * 200}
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

      {result.progress.length > 0 ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Practice progress
          </p>
          <svg
            viewBox={`0 0 ${Math.max(280, result.progress.length * 60)} 120`}
            className="mt-2 w-full"
            role="img"
            aria-label="GWAM over practice sessions"
          >
            {(() => {
              const max = Math.max(...result.progress.map((p) => p.gwam), 1);
              const pts = result.progress.map((p, i) => {
                const x = 40 + i * 60;
                const y = 100 - (p.gwam / max) * 80;
                return `${x},${y}`;
              });
              return (
                <>
                  <polyline
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="text-accent"
                    points={pts.join(' ')}
                  />
                  {result.progress.map((p, i) => {
                    const x = 40 + i * 60;
                    const y = 100 - (p.gwam / max) * 80;
                    return (
                      <g key={p.label + i}>
                        <circle cx={x} cy={y} r={4} className="fill-accent" />
                        <text
                          x={x}
                          y={114}
                          textAnchor="middle"
                          className="fill-current text-[9px]"
                        >
                          {p.label.slice(0, 8)}
                        </text>
                        <text
                          x={x}
                          y={y - 8}
                          textAnchor="middle"
                          className="fill-current text-[9px]"
                        >
                          {roundN(p.gwam, 0)}
                        </text>
                      </g>
                    );
                  })}
                </>
              );
            })()}
          </svg>
        </div>
      ) : null}
    </div>
  );
}
