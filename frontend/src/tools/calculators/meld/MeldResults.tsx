import type { MeldResult } from './types';

interface Props {
  result: MeldResult | null;
}

export function MeldResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter bilirubin, creatinine, INR, and sodium to see legacy MELD scores.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <p className="text-sm font-semibold text-accent">
          Using the original formula
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg bg-muted/25 px-3 py-2 text-center">
            <p className="text-[11px] uppercase text-muted-foreground">
              MELD score
            </p>
            <p className="text-xl font-semibold tabular-nums text-accent">
              {result.originalScore}
            </p>
          </div>
          <div className="rounded-lg bg-muted/25 px-3 py-2 text-center">
            <p className="text-[11px] uppercase text-muted-foreground">
              Mortality
            </p>
            <p className="text-xl font-semibold tabular-nums text-accent">
              {result.originalMortalityPct}%
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <p className="text-sm font-semibold text-accent">
          Using the improved formula (2016 MELD-Na)
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg bg-muted/25 px-3 py-2 text-center">
            <p className="text-[11px] uppercase text-muted-foreground">
              MELD score
            </p>
            <p className="text-xl font-semibold tabular-nums text-accent">
              {result.meldNaScore}
            </p>
          </div>
          <div className="rounded-lg bg-muted/25 px-3 py-2 text-center">
            <p className="text-[11px] uppercase text-muted-foreground">
              Mortality
            </p>
            <p className="text-xl font-semibold tabular-nums text-accent">
              {result.meldNaMortalityPct}%
            </p>
          </div>
        </div>
      </div>

      <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
        Legacy educational formulas only. Current US liver allocation uses OPTN
        MELD 3.0 and related policy — consult transplant clinicians / official
        OPTN calculators for allocation decisions.
      </p>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
