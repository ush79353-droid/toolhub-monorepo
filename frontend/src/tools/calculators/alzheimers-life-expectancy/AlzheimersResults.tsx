import type { AlzheimersResult } from './types';

interface Props {
  result: AlzheimersResult | null;
}

export function AlzheimersResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Select a Global Deterioration Scale stage to see educational ranges.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Duration of the stage
        </p>
        <p className="mt-1 text-lg font-semibold text-accent">{result.duration}</p>
      </div>
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Life expectancy
        </p>
        <p className="mt-1 text-lg font-semibold text-accent">
          {result.lifeExpectancy}
        </p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
