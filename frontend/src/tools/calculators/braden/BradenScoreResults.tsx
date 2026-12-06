import type { BradenResult } from './types';

interface Props {
  result: BradenResult | null;
  answeredCount: number;
}

export function BradenScoreResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? 'Complete all six Braden subscales to see component scores, total (6–23), and risk group.'
          : `Answered ${answeredCount} of 6 — select every subscale for the total and risk label.`}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Braden score
        </p>
        <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
          {result.total}
        </p>
        <p className="mt-2 text-center text-sm font-medium text-accent">
          Risk group: {result.bandLabel}
        </p>
        <p className="mt-2 text-center text-sm text-accent">
          {result.interpretationSentence}
        </p>
      </div>

      <dl className="divide-y divide-border rounded-xl border border-border text-sm">
        {result.subscaleScores.map((row) => (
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
        <p className="mb-2 font-medium text-accent">
          Common educational risk bands
        </p>
        <ul className="list-disc space-y-1 pl-4">
          <li>≥18: Average (lower risk on this scale)</li>
          <li>16–17: Mild</li>
          <li>13–15: Moderate</li>
          <li>≤12: High</li>
        </ul>
        <p className="mt-2">
          Facilities often adopt different cutoffs or action thresholds. Some
          references describe 19+ as minimal risk — always confirm with your
          unit protocol.
        </p>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}