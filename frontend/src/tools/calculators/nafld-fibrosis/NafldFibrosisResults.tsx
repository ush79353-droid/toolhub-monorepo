import type { NafldFibrosisResult } from './types';

interface Props {
  result: NafldFibrosisResult | null;
}

export function NafldFibrosisResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter personal details and labs to see the NAFLD fibrosis score.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          NAFLD fibrosis score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.formattedScore}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
        <p className="font-semibold">Interpretation</p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {result.interpretation}
        </p>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
