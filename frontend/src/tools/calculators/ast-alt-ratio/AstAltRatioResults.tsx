import type { AstAltResult } from './types';

interface Props {
  result: AstAltResult | null;
}

export function AstAltRatioResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter AST and ALT to see the AST/ALT ratio.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          AST/ALT ratio
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.formattedRatio}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
        <p className="font-semibold">Results interpretation (educational)</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-muted-foreground">
          <li>
            Ratio &gt;2 (with elevated enzymes) is often discussed in alcoholic
            hepatitis contexts — not diagnostic alone.
          </li>
          <li>
            Ratio &gt;1 in chronic viral hepatitis may associate with advancing
            fibrosis/cirrhosis risk in literature — confirm clinically.
          </li>
          <li>
            Ratio &lt;1 is common in many hepatocellular patterns (e.g. viral /
            NAFLD contexts) and has many causes.
          </li>
        </ul>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
