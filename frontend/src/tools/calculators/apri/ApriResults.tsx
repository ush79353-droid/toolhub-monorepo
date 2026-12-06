import type { ApriResult } from './types';

interface Props {
  result: ApriResult | null;
}

export function ApriResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter AST level and platelet count to see the APRI score.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          APRI score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.formattedApri}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
        <p className="font-semibold">APRI score interpretation</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-muted-foreground">
          <li>
            <span className="font-medium text-accent">Significant fibrosis:</span>{' '}
            APRI threshold 0.7 (77% sensitive, 72% specific) — HCV meta-analysis
            summary (Lin et al.); not a universal diagnosis.
          </li>
          <li>
            <span className="font-medium text-accent">Severe fibrosis:</span>{' '}
            APRI threshold 1.0 (61% sensitive, 64% specific) — same meta-analysis
            context; performance varies by population.
          </li>
          <li>
            <span className="font-medium text-accent">Cirrhosis:</span> APRI
            threshold 2.0 (about 35% sensitive, 89% specific in commonly cited
            HCV summaries) — high specificity / lower sensitivity; confirm with
            clinical evaluation.
          </li>
        </ul>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
