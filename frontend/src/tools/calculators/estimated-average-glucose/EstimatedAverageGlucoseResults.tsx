import type { EstimatedAverageGlucoseResult } from './types';

interface Props {
  result: EstimatedAverageGlucoseResult | null;
}

export function EstimatedAverageGlucoseResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter HbA1c or estimated average glucose to see the ADAG pair and
        educational ADA band.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated average glucose
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.formattedEag}{' '}
          <span className="text-sm font-medium text-muted-foreground">
            {result.glucoseUnit}
          </span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          HbA1c {result.formattedA1c}% · {result.categoryLabel}
        </p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.contextNote}
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
