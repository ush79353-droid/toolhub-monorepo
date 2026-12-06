import type { Fib4Result } from './types';

interface Props {
  result: Fib4Result | null;
}

export function Fib4Results({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter age, AST, ALT, and platelets to see FIB-4 and APRI.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            FIB-4
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.formattedFib4}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            APRI
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.formattedApri}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Uses AST ULN 40 U/L (no ULN field in this tool).
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
        <p className="font-semibold">FIB-4 interpretation (educational)</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-muted-foreground">
          <li>
            &lt;1.45 — often used to help rule out advanced fibrosis in cited HCV
            cohorts (~90% sensitivity in Sterling et al. discussion).
          </li>
          <li>
            &gt;3.25 — often used to suggest advanced fibrosis (~97% specificity in
            the same literature context).
          </li>
          <li>1.45–3.25 — indeterminate band between those cutoffs.</li>
        </ul>
        {result.ageOutsidePeakWindow ? (
          <p className="mt-2 text-xs text-amber-700">
            Age is outside the ~35–65 window where FIB-4 performance is most often
            discussed — interpret cautiously.
          </p>
        ) : null}
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
