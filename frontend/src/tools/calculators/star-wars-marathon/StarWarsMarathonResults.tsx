'use client';

import { formatMinutes } from './calculation';
import type { StarWarsMarathonInput, StarWarsMarathonResult } from './types';

interface Props {
  result: StarWarsMarathonResult | null;
  input: StarWarsMarathonInput;
  onToggleComplete: (id: string) => void;
  onResetProgress: () => void;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-semibold text-accent">{value}</p>
    </div>
  );
}

export function StarWarsMarathonResults({
  result,
  input,
  onToggleComplete,
  onResetProgress,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        aria-live="polite"
      >
        Select titles and set your schedule to see marathon estimates.
      </div>
    );
  }

  const scheduleByDay = new Map<number, typeof result.schedule>();
  for (const row of result.schedule) {
    const list = scheduleByDay.get(row.dayIndex) ?? [];
    list.push(row);
    scheduleByDay.set(row.dayIndex, list);
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated completion
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.completionDate ?? '—'}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Elapsed {formatMinutes(result.elapsedMinutes)}
          {result.requiredViewingDays != null
            ? ` · ${result.requiredViewingDays} viewing day${result.requiredViewingDays === 1 ? '' : 's'}`
            : ''}
        </p>
        {result.completionDateTime ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Approx. finish clock: {result.completionDateTime}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Metric
          label="Total watch time"
          value={formatMinutes(result.contentMinutes)}
        />
        <Metric label="Break time" value={formatMinutes(result.breakMinutes)} />
        <Metric label="Sleep time" value={formatMinutes(result.sleepMinutes)} />
        <Metric
          label="Progress"
          value={`${result.progressPercent}% · ${formatMinutes(result.remainingMinutes)} left`}
        />
        <Metric
          label="Movies / series"
          value={`${result.selectedMovieCount} / ${result.selectedSeriesCount}`}
        />
        <Metric
          label="Episodes (series)"
          value={String(result.selectedEpisodeCount)}
        />
      </div>

      {result.hasEstimatedRuntimes ? (
        <p className="text-xs text-amber-800">
          Includes estimated series runtimes—finish dates are approximate.
        </p>
      ) : null}

      {result.rows.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[20rem] text-left text-sm">
            <caption className="sr-only">Selected titles and progress</caption>
            <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Done</th>
                <th className="px-3 py-2 font-medium">#</th>
                <th className="px-3 py-2 font-medium">Title</th>
                <th className="px-3 py-2 font-medium">Runtime</th>
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row) => (
                <tr key={row.id} className="border-t border-border">
                  <td className="px-3 py-2">
                    <input
                      type="checkbox"
                      checked={row.completed}
                      aria-label={`Mark ${row.title} watched`}
                      onChange={() => onToggleComplete(row.id)}
                    />
                  </td>
                  <td className="px-3 py-2">{row.orderIndex}</td>
                  <td className="px-3 py-2 text-accent">
                    {row.title}
                    {row.runtimeIsEstimate ? (
                      <span className="ml-1 text-xs text-muted-foreground">
                        (est.)
                      </span>
                    ) : null}
                  </td>
                  <td className="px-3 py-2">
                    {formatMinutes(row.runtimeMinutes)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="h-9 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent"
          onClick={onResetProgress}
          disabled={input.completedIds.length === 0}
        >
          Reset progress
        </button>
      </div>

      {scheduleByDay.size > 0 ? (
        <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
          <p className="text-sm font-semibold text-accent">Viewing schedule</p>
          <div className="mt-2 max-h-80 space-y-3 overflow-y-auto">
            {[...scheduleByDay.entries()].map(([day, rows]) => (
              <details key={day} className="rounded-lg border border-border bg-white px-3 py-2" open={day <= 2}>
                <summary className="cursor-pointer text-sm font-medium text-accent">
                  Day {day}
                  {rows[0] ? ` · ${rows[0].date}` : ''}
                </summary>
                <ul className="mt-2 space-y-1 text-xs text-muted-foreground sm:text-sm">
                  {rows.map((r, idx) => (
                    <li key={`${r.contentId}-${idx}`}>
                      {r.kind === 'break'
                        ? `Break — ${formatMinutes(r.durationMinutes)}`
                        : r.kind === 'sleep'
                          ? `Sleep — ${formatMinutes(r.durationMinutes)}`
                          : `${r.title} — ${formatMinutes(r.durationMinutes)}`}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
