import type { ChildPughResult } from './types';

interface Props {
  result: ChildPughResult | null;
}

export function ChildPughResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Select one option in each category to see the Child–Pugh class.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Points
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.total}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Class
          </p>
          <p className="mt-1 text-2xl font-semibold text-accent">
            {result.childClass}
          </p>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-white px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        Class A = 5–6, B = 7–9, C = 10–15 (modified Child–Pugh with INR). Published
        one-year survival figures on many educational pages are historical cohort
        estimates — not individualized predictions.
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
