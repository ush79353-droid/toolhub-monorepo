import type { FreeTestosteroneResult } from './types';

interface Props {
  result: FreeTestosteroneResult | null;
}

export function FreeTestosteroneResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter albumin, total testosterone, and SHBG to estimate free and
        bioavailable testosterone (Vermeulen).
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Free testosterone
          </p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-accent">
            {result.formattedFree}{' '}
            <span className="text-sm font-medium text-muted-foreground">
              ng/dL
            </span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {result.formattedFreePercent}% of total
          </p>
        </div>
        <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Bioavailable (CBAT)
          </p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-accent">
            {result.formattedBioavailable}{' '}
            <span className="text-sm font-medium text-muted-foreground">
              ng/dL
            </span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {result.formattedBioavailablePercent}% of total
          </p>
        </div>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
