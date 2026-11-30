'use client';

import { formatCount, formatPct, roundN } from './calculation';
import type { DrakeLoveResult } from './types';

interface Props {
  result: DrakeLoveResult | null;
}

function FunnelChart({ result }: { result: DrakeLoveResult }) {
  const max = Math.max(result.population, 1);
  const barMax = 220;

  return (
    <div
      className="rounded-xl border border-border bg-muted/10 px-3 py-3"
      aria-label="Illustrative population funnel chart"
    >
      <p className="mb-2 text-sm font-semibold text-accent">
        Filtering funnel (modeled)
      </p>
      <svg
        viewBox={`0 0 320 ${result.stages.length * 36 + 8}`}
        className="h-auto w-full"
        role="img"
        aria-label="Bar chart of remaining population after each filter"
      >
        {result.stages.map((s, i) => {
          const w = Math.max(2, (s.remaining / max) * barMax);
          const y = i * 36 + 4;
          return (
            <g key={s.id}>
              <text
                x={0}
                y={y + 12}
                className="fill-current"
                style={{ fontSize: 10 }}
              >
                {s.label}
              </text>
              <rect
                x={0}
                y={y + 16}
                width={w}
                height={12}
                rx={3}
                fill="hsl(var(--accent))"
                opacity={0.35 + (i / result.stages.length) * 0.55}
              />
              <text
                x={Math.min(w + 6, 280)}
                y={y + 26}
                style={{ fontSize: 10 }}
                className="fill-current"
              >
                {formatCount(s.remaining)}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="mt-3 space-y-1 text-xs text-muted-foreground">
        {result.stages.map((s) => (
          <li key={`alt-${s.id}`}>
            {s.label}: {formatCount(s.remaining)}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-white px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-accent">{value}</p>
    </div>
  );
}

export function DrakeLoveResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter population, adult ages, and compatibility percentages (0–100%) to
        see an illustrative estimate.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs text-muted-foreground">
          Estimated potential partners (illustrative)
        </p>
        <p className="text-2xl font-semibold text-accent">
          {formatCount(result.estimatedPartners)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Expected count under your assumptions — not observed matches.
        </p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Metric
          label="Share of population"
          value={formatPct(result.compatiblePctOfPopulation, 4)}
        />
        <Metric
          label="Remainder (not in pool)"
          value={formatCount(result.ineligiblePopulation)}
        />
      </div>

      <FunnelChart result={result} />

      {result.encounter ? (
        <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
          <p className="text-sm font-semibold text-accent">
            Illustrative probability of at least one compatible encounter
          </p>
          <p className="mt-1 text-lg font-semibold text-accent">
            {formatPct(result.encounter.probability * 100, 2)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            n = {result.encounter.encounters}, q ={' '}
            {formatPct(result.encounter.q * 100, 4)}. Not a probability of love,
            relationship formation, or marriage.
          </p>
        </div>
      ) : null}

      {result.scenario ? (
        <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
          <p className="mb-2 text-sm font-semibold text-accent">
            Scenario comparison
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            <Metric
              label="Scenario A (current)"
              value={formatCount(result.scenario.partnersA)}
            />
            <Metric
              label="Scenario B (adjusted)"
              value={formatCount(result.scenario.partnersB)}
            />
            <Metric
              label="Absolute difference (B − A)"
              value={formatCount(result.scenario.absoluteDiff)}
            />
            <Metric
              label="% difference vs A"
              value={
                result.scenario.percentDiff == null
                  ? 'Undefined (A = 0)'
                  : formatPct(result.scenario.percentDiff, 1)
              }
            />
          </div>
        </div>
      ) : null}

      <div className="rounded-lg border border-border bg-white px-3 py-2 text-xs text-muted-foreground">
        <p className="font-medium text-accent">Assumption summary</p>
        <ul className="mt-1 list-disc space-y-0.5 pl-4">
          <li>Age {roundN(result.factors.age * 100, 2)}%</li>
          <li>Gender {roundN(result.factors.gender * 100, 2)}%</li>
          <li>Available {roundN(result.factors.availability * 100, 2)}%</li>
          <li>Mutual {roundN(result.factors.mutual * 100, 2)}%</li>
          <li>Lifestyle {roundN(result.factors.lifestyle * 100, 2)}%</li>
          <li>Values {roundN(result.factors.values * 100, 2)}%</li>
          <li>Additional {roundN(result.factors.additional * 100, 2)}%</li>
        </ul>
      </div>

      <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
        {result.warnings.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}
