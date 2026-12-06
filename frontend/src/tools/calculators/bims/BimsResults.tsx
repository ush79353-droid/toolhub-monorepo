import type { BimsResult } from './types';

interface Props {
  result: BimsResult | null;
  answeredCount: number;
}

export function BimsResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? 'Complete all three interview parts to see the BIMS total (00–15) and interpretation.'
          : `Answered ${answeredCount} of 7 — complete every section for the total. No item is preselected.`}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          BIMS score
        </p>
        <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
          {result.totalDisplay}
        </p>
        <p className="mt-3 text-center text-sm text-accent">
          {result.interpretationSentence}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        <p className="mb-2 font-medium text-accent">Cognitive result bands</p>
        <ul className="list-disc space-y-1 pl-4">
          <li>0–7: Severe cognitive impact</li>
          <li>8–12: Moderate impairment</li>
          <li>13–15: Intact cognitive response</li>
        </ul>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}