import type { TinettiResult } from './types';
import { TOTAL_ITEM_COUNT } from './calculation';

interface Props {
  result: TinettiResult | null;
  answeredCount: number;
}

export function TinettiResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? `Select an observation for each of ${TOTAL_ITEM_COUNT} POMA items (none preselected).`
          : `Answered ${answeredCount} of ${TOTAL_ITEM_COUNT} — complete every balance and gait item for totals.`}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs text-muted-foreground">Balance score</p>
          <p className="text-2xl font-semibold tabular-nums text-accent">
            {result.balanceTotal}
          </p>
          <p className="text-xs text-muted-foreground">of {result.balanceMax}</p>
        </div>
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs text-muted-foreground">Gait score</p>
          <p className="text-2xl font-semibold tabular-nums text-accent">
            {result.gaitTotal}
          </p>
          <p className="text-xs text-muted-foreground">of {result.gaitMax}</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Total score
        </p>
        <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
          {result.total}
        </p>
        <p className="text-center text-xs text-muted-foreground">
          of {result.totalMax}
        </p>
        <p className="mt-3 text-center text-sm font-medium text-accent">
          {result.riskLabel}
        </p>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          {result.interpretation}
        </p>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}