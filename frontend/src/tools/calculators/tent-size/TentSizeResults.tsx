'use client';

import { formatArea, round2 } from './calculation';
import type { TentSizeResult } from './types';

interface Props {
  result: TentSizeResult | null;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

function BarRow({
  label,
  value,
  max,
  display,
}: {
  label: string;
  value: number;
  max: number;
  display: string;
}) {
  return (
    <li>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span>{display}</span>
      </div>
      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary/80"
          style={{
            width: `${Math.min(100, (value / Math.max(max, 1e-9)) * 100)}%`,
          }}
        />
      </div>
    </li>
  );
}

export function TentSizeResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter guests, seating, and optional service areas to estimate tent
        size.
      </div>
    );
  }

  const unit = result.displayUnit;
  const fa = (sqft: number) => formatArea(sqft, unit);

  const alloc = [
    { label: 'Guest seating', value: result.guestAreaSqFt },
    { label: 'Service facilities', value: result.serviceAreaSqFt },
    { label: 'Dance floor', value: result.danceFloorSqFt },
    { label: 'Stage', value: result.stageSqFt },
    {
      label: 'Other extras',
      value:
        result.djBoothSqFt +
        result.photoBoothSqFt +
        result.entranceSqFt +
        result.equipmentSqFt +
        result.customAreaSqFt,
    },
    { label: 'Contingency', value: result.contingencyAreaSqFt },
  ].filter((r) => r.value > 0 || r.label === 'Guest seating');

  const allocMax = Math.max(1, ...alloc.map((r) => r.value));
  const compareMax = Math.max(
    result.totalRequiredSqFt,
    result.recommended?.areaSqFt ?? 0,
    1
  );

  const totalAlloc = alloc.reduce((s, r) => s + r.value, 0) || 1;

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Total required area
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {fa(result.totalRequiredSqFt)}
        </p>
        <p className="mt-1 text-sm text-white/85">
          {result.guests} guests · {result.seating} ·{' '}
          {fa(result.areaPerGuestSqFt)} / guest
        </p>
      </div>

      {result.recommended ? (
        <div className="rounded-xl border border-primary/30 bg-primary/5 px-4 py-3">
          <p className="text-sm font-semibold text-accent">
            Recommended example tent: {result.recommended.label}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Tent area {fa(result.recommended.areaSqFt)} · unused vs requirement{' '}
            {fa(result.recommended.unusedSqFt)}
          </p>
        </div>
      ) : result.customSuggestionLabel ? (
        <p className="rounded-xl border border-border bg-muted/20 px-3 py-3 text-sm text-muted-foreground">
          {result.customSuggestionLabel}
        </p>
      ) : null}

      {result.alternatives.length > 0 ? (
        <p className="text-xs text-muted-foreground">
          Other example sizes that also fit:{' '}
          {result.alternatives.map((a) => a.label).join(', ')}
        </p>
      ) : null}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric label="Guest area" value={fa(result.guestAreaSqFt)} />
        <Metric label="Service area" value={fa(result.serviceAreaSqFt)} />
        <Metric
          label="Additional area"
          value={fa(result.additionalAreaSqFt)}
        />
        <Metric
          label="Contingency"
          value={fa(result.contingencyAreaSqFt)}
        />
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Space allocation breakdown"
      >
        <p className="text-sm font-semibold text-accent">Space allocation</p>
        <ul className="mt-3 space-y-2">
          {alloc.map((row) => (
            <BarRow
              key={row.label}
              label={`${row.label} (${round2((row.value / totalAlloc) * 100)}%)`}
              value={row.value}
              max={allocMax}
              display={fa(row.value)}
            />
          ))}
        </ul>
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Required versus recommended tent area"
      >
        <p className="text-sm font-semibold text-accent">
          Required vs recommended
        </p>
        <ul className="mt-3 space-y-2">
          <BarRow
            label="Required"
            value={result.totalRequiredSqFt}
            max={compareMax}
            display={fa(result.totalRequiredSqFt)}
          />
          {result.recommended ? (
            <BarRow
              label="Recommended tent"
              value={result.recommended.areaSqFt}
              max={compareMax}
              display={fa(result.recommended.areaSqFt)}
            />
          ) : null}
        </ul>
      </div>

      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-3 py-4 text-center"
        role="img"
        aria-label="Illustrative tent boundary schematic"
      >
        <p className="text-xs font-medium text-muted-foreground">
          Illustrative footprint (not a floor plan)
        </p>
        <div className="mx-auto mt-3 flex h-24 w-full max-w-xs items-center justify-center rounded-md border-2 border-accent/40 bg-white">
          <span className="text-sm font-semibold text-accent">
            {result.recommended
              ? result.recommended.label
              : fa(result.totalRequiredSqFt)}
          </span>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
