import type { MorseResult } from './types';

interface Props {
  result: MorseResult | null;
  answeredCount: number;
}

export function MorseFallScaleResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? 'Complete all six Morse Fall Scale items to see the total (0–125) and risk category.'
          : `Answered ${answeredCount} of 6 — select every item for the total and risk label.`}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Morse fall score
        </p>
        <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
          {result.total}
        </p>
        <p className="mt-2 text-center text-sm font-medium text-accent">
          Risk category: {result.bandLabel}
        </p>
        <p className="mt-2 text-center text-sm text-accent">
          {result.interpretationSentence}
        </p>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          {result.preventionGuidance}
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
        <p className="mb-2 font-medium text-accent">
          Educational risk bands (AHRQ-aligned)
        </p>
        <ul className="list-disc space-y-1 pl-4">
          <li>0–24: Low risk — standard fall prevention interventions</li>
          <li>25–45: Medium risk — standard fall prevention interventions</li>
          <li>
            &gt;45: High risk — high-risk fall prevention interventions
          </li>
        </ul>
        <p className="mt-2">
          Some tools treat 45 as high risk or use slightly different cutoffs.
          Always confirm boundary handling with your facility protocol.
        </p>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
