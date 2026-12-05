import type { GlycemicIndexResult } from './types';

interface Props {
  results: GlycemicIndexResult[];
}

function tone(band: GlycemicIndexResult['band']): string {
  if (band === 'low') return 'border-emerald-200 bg-emerald-50 text-emerald-900';
  if (band === 'medium') return 'border-amber-200 bg-amber-50 text-amber-950';
  return 'border-rose-200 bg-rose-50 text-rose-950';
}

export function GlycemicIndexResults({ results }: Props) {
  if (results.length === 0) {
    return (
      <p className="text-xs text-muted-foreground">
        Select a food in one or more categories to see its glycemic index and
        low / mid / high band.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {results.map((r) => (
        <div
          key={r.food.id}
          className={`rounded-xl border px-4 py-3 ${tone(r.band)}`}
        >
          <p className="text-sm font-semibold">{r.food.name}</p>
          <p className="mt-1 text-xl font-semibold tabular-nums">
            GI {r.food.gi}{' '}
            <span className="text-sm font-medium opacity-80">
              ({r.bandLabel})
            </span>
          </p>
          {r.food.note ? (
            <p className="mt-1 text-xs leading-relaxed opacity-80">
              {r.food.note}
            </p>
          ) : null}
        </div>
      ))}
      <p className="text-xs leading-relaxed text-muted-foreground">
        {results[0]?.disclaimer}
      </p>
    </div>
  );
}
