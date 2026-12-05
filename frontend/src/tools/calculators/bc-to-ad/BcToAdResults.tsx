'use client';

import { formatHistoricalYear } from './calculation';
import type { BCToADResult } from './types';

interface Props {
  result: BCToADResult | null;
  detailsOpen: boolean;
  onToggleDetails: () => void;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function BcToAdResults({
  result,
  detailsOpen,
  onToggleDetails,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter valid BC and AD years to see the historical time difference.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Time between
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.formattedResult}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {formatHistoricalYear(result.bcYear, 'BC')} →{' '}
          {formatHistoricalYear(result.adYear, 'AD')}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Total years"
          value={result.totalYears.toLocaleString('en-US')}
        />
        <Metric
          label="Centuries"
          value={result.centuries.toLocaleString('en-US', {
            maximumFractionDigits: 6,
          })}
        />
        <Metric
          label="Millennia"
          value={result.millennia.toLocaleString('en-US', {
            maximumFractionDigits: 6,
          })}
        />
        <Metric label="Formula" value={result.formula} />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 text-sm text-accent">
        <p className="font-semibold">Calculation</p>
        <p className="mt-1 font-mono text-sm tabular-nums text-muted-foreground">
          {result.formulaExpanded}
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-muted/10 px-3 py-3">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Timeline
        </p>
        <p className="mt-2 whitespace-nowrap font-mono text-xs text-accent sm:text-sm">
          {result.timelineLabel}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleDetails}
          aria-expanded={detailsOpen}
        >
          Notes
          <span className="text-xs font-normal text-muted-foreground">
            {detailsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {detailsOpen ? (
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <p>{result.modelNote}</p>
            <p className="text-xs">{result.disclaimer}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
