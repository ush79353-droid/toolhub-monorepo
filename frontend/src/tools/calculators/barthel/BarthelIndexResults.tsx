import type { BarthelResult } from './types';

interface Props {
  result: BarthelResult | null;
  answeredCount: number;
}

export function BarthelIndexResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? 'Score all ten ADL items to see subtotals and the Barthel total (0–100).'
          : `Scored ${answeredCount} of 10 — complete every item for the total and interpretation.`}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Barthel score
        </p>
        <p className="mt-1 text-center text-2xl font-semibold tabular-nums text-accent">
          {result.total}
          <span className="text-sm font-medium text-muted-foreground">
            {' '}
            / 100
          </span>
        </p>
        <p className="mt-2 text-center text-sm font-medium text-accent">
          {result.bandLabel}
        </p>
      </div>

      <dl className="divide-y divide-border rounded-xl border border-border text-sm">
        {result.itemScores.map((row) => (
          <div
            key={row.key}
            className="flex items-center justify-between gap-3 px-3 py-2"
          >
            <dt className="text-accent">{row.label}</dt>
            <dd className="shrink-0 tabular-nums font-medium text-accent">
              {row.points}
            </dd>
          </div>
        ))}
      </dl>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        Common bands on educational pages: 100 independent; 91–99 slightly
        dependent; 61–90 moderately dependent; 21–60 severely dependent; 0–20
        totally dependent. Wording and cutoffs vary by version — confirm with
        your clinical protocol.
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}