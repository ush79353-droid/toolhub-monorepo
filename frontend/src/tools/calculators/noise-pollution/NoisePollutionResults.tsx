import type { NoisePollutionResult } from './types';

interface Props {
  result: NoisePollutionResult | null;
}

export function NoisePollutionResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter an A-weighted noise level (dBA) to see the NIOSH recommended
        maximum exposure duration.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Allowable exposure time
        </p>
        <p className="mt-1 text-center text-2xl font-semibold tabular-nums text-accent sm:text-3xl">
          {result.formattedDuration}
        </p>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          at {result.levelDba} dBA (NIOSH 85 dBA / 3 dB exchange)
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        <p className="font-medium text-accent">Model</p>
        <p className="mt-1">{result.formulaNote}</p>
        <p className="mt-2">
          Examples: 85 dBA → 8 h; 88 dBA → 4 h; 91 dBA → 2 h; 94 dBA → 1 h.
        </p>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
