import type { DisplayMode, OneRepMaxResult } from './types';

interface Props {
  result: OneRepMaxResult | null;
  displayMode: DisplayMode;
}

export function OneRepMaxResults({ result, displayMode }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter load and repetitions to estimate one-rep max. Leave fields blank
        until you have a completed set — nothing is prefilled.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          One-rep max
        </p>
        <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
          {result.oneRm} {result.unit}
        </p>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          {result.methodLabel}
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-left text-xs text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">
                {displayMode === 'percentages' ? '% of 1RM' : 'Reps'}
              </th>
              <th className="px-3 py-2 font-medium">Load ({result.unit})</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {result.rows.map((row) => (
              <tr key={`${displayMode}-${row.reps}`}>
                <td className="px-3 py-2 tabular-nums text-accent">
                  {displayMode === 'percentages' ? `${row.reps}%` : row.reps}
                </td>
                <td className="px-3 py-2 tabular-nums font-medium text-accent">
                  {row.load}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
