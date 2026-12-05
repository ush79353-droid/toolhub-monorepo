import type { HomaIrResult } from './types';

interface Props {
  result: HomaIrResult | null;
}

export function HomaIrResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter fasting glucose and fasting insulin to see HOMA-IR and QUICKI.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            HOMA-IR
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.formattedHomaIr}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            QUICKI
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.formattedQuicki}
          </p>
        </div>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
