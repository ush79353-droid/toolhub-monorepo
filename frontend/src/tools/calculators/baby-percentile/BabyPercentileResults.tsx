import type { BabyPercentileResult } from './types';

interface BabyPercentileResultsProps {
  result: BabyPercentileResult | null;
}

export function BabyPercentileResults({ result }: BabyPercentileResultsProps) {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 sm:p-5">
      <h3 className="text-[15px] font-semibold text-accent">Results</h3>
      <p className="mt-1 text-xs italic text-muted-foreground">
        {result?.sourceLabel ??
          "This tool is based on WHO's child growth standards."}
      </p>

      {result ? (
        <div className="mt-3 space-y-4">
          {result.indicators.map((row) => (
            <div
              key={row.indicator}
              className="rounded-xl border border-border/80 bg-muted/20 p-3 sm:p-4"
            >
              <p className="text-xs font-medium text-muted-foreground">
                {row.label}
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
                {row.formattedPercentile}
                <span className="ml-1 text-base font-medium text-muted-foreground">
                  percentile
                </span>
              </p>
              <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
                <div>
                  <dt className="text-muted-foreground">Value</dt>
                  <dd className="font-medium tabular-nums text-accent">
                    {row.formattedValue} {row.unit}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">z-score</dt>
                  <dd className="font-medium tabular-nums text-accent">
                    {row.formattedZScore}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted-foreground">WHO median (same age/sex)</dt>
                  <dd className="font-medium tabular-nums text-accent">
                    {row.formattedMedian} {row.unit}
                  </dd>
                </div>
              </dl>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {row.rangeText}
              </p>
            </div>
          ))}
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          Enter age (0–24 months) and at least one measurement to see WHO
          percentiles.
        </p>
      )}
    </div>
  );
}