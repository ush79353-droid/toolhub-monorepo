'use client';

import { formatMinutesReadable, round2 } from './calculation';
import type { PodcastDeadTimeResult } from './types';

interface Props {
  result: PodcastDeadTimeResult | null;
}

export function PodcastDeadTimeResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter daily activities and podcast preferences to estimate listening
        opportunity and episode capacity.
      </div>
    );
  }

  const maxActivity = Math.max(
    1,
    ...result.activityBreakdown.map((r) => r.minutes)
  );
  const listenBars = [
    { label: 'Week', minutes: result.weeklyListeningMinutes },
    { label: 'Month', minutes: result.monthlyListeningMinutes },
    { label: 'Year', minutes: result.yearlyListeningMinutes },
  ];
  const maxListen = Math.max(1, ...listenBars.map((b) => b.minutes));

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Potential listening during routine activities
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {formatMinutesReadable(result.availableMinutesPerDay)}
          <span className="text-base font-normal"> / listening day</span>
        </p>
        <p className="mt-1 text-sm text-white/85">
          Effective at {result.efficiencyPercent}%:{' '}
          {formatMinutesReadable(result.effectiveListeningMinutesPerDay)} ·{' '}
          {result.playbackSpeed}× playback
        </p>
      </div>

      {result.overDayWarning ? (
        <p className="text-xs text-amber-800" role="status">
          Total activity time exceeds 24 hours/day—check for overlapping
          activities or unit mistakes.
        </p>
      ) : null}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <Metric
          label="Weekly listening"
          value={formatMinutesReadable(result.weeklyListeningMinutes)}
        />
        <Metric
          label="Monthly listening"
          value={formatMinutesReadable(result.monthlyListeningMinutes)}
        />
        <Metric
          label="Yearly listening"
          value={formatMinutesReadable(result.yearlyListeningMinutes)}
        />
        <Metric
          label="Weekly content"
          value={formatMinutesReadable(result.weeklyContentMinutes)}
        />
        <Metric
          label="Monthly content"
          value={formatMinutesReadable(result.monthlyContentMinutes)}
        />
        <Metric
          label="Yearly content"
          value={formatMinutesReadable(result.yearlyContentMinutes)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Episodes / week
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.weeklyCompleteEpisodes}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Equivalents: {round2(result.weeklyEpisodeEquivalents)}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Episodes / month
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.monthlyCompleteEpisodes}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Equivalents: {round2(result.monthlyEpisodeEquivalents)}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Episodes / year
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.yearlyCompleteEpisodes}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Equivalents: {round2(result.yearlyEpisodeEquivalents)}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
        <p className="text-sm font-medium text-accent">
          Playback vs 1× (same weekly content)
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {result.playbackTimeSavedMinutesWeekly >= 0
            ? `About ${formatMinutesReadable(result.playbackTimeSavedMinutesWeekly)} less clock time than listening at 1×.`
            : `About ${formatMinutesReadable(Math.abs(result.playbackTimeSavedMinutesWeekly))} more clock time than at 1× (speed below 1×).`}
        </p>
      </div>

      {result.activityBreakdown.length > 0 ? (
        <div
          className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
          role="img"
          aria-label="Daily activity time breakdown"
        >
          <p className="text-sm font-semibold text-accent">
            Daily activity breakdown
          </p>
          <ul className="mt-3 space-y-2">
            {result.activityBreakdown.map((row) => (
              <li key={row.id}>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{row.label}</span>
                  <span>{formatMinutesReadable(row.minutes)}</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-accent/80"
                    style={{
                      width: `${Math.min(100, (row.minutes / maxActivity) * 100)}%`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Listening time week month year comparison"
      >
        <p className="text-sm font-semibold text-accent">
          Listening time (clock)
        </p>
        <ul className="mt-3 space-y-2">
          {listenBars.map((row) => (
            <li key={row.label}>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{row.label}</span>
                <span>{formatMinutesReadable(row.minutes)}</span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary/80"
                  style={{
                    width: `${Math.min(100, (row.minutes / maxListen) * 100)}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[260px] text-left text-sm">
          <caption className="bg-muted/40 px-3 py-2 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Clock time to finish this week&apos;s content at each speed
          </caption>
          <thead>
            <tr className="border-t border-border text-xs text-muted-foreground">
              <th className="px-3 py-2 font-medium">Speed</th>
              <th className="px-3 py-2 font-medium">Listening time</th>
            </tr>
          </thead>
          <tbody>
            {result.speedCompare.map((row) => (
              <tr key={row.speed} className="border-t border-border">
                <td className="px-3 py-2 text-accent">{row.speed}×</td>
                <td className="px-3 py-2 tabular-nums font-medium text-accent">
                  {row.formatted}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-muted-foreground">{result.explanation}</p>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}
