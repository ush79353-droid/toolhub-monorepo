'use client';

import { formatHoursMinutes, round2 } from './calculation';
import type { AudiobooksDeadTimeResult } from './types';

interface Props {
  result: AudiobooksDeadTimeResult | null;
}

export function AudiobooksDeadTimeResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter daily activities and audiobook settings to estimate reclaimable
        listening time.
      </div>
    );
  }

  const progress = result.progressTowardNextMonth;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Daily available / effective listening
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {formatHoursMinutes(result.dailyDeadHours)}
        </p>
        <p className="mt-1 text-sm text-white/85">
          Effective at {result.efficiencyPercent}%:{' '}
          {formatHoursMinutes(result.effectiveDailyHours)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric label="Weekly" value={formatHoursMinutes(result.weeklyDeadHours)} />
        <Metric
          label="Monthly avg"
          value={formatHoursMinutes(result.monthlyDeadHours)}
        />
        <Metric label="Yearly" value={formatHoursMinutes(result.yearlyDeadHours)} />
        <Metric
          label="Playback dur."
          value={formatHoursMinutes(result.audiobookPlaybackDurationHours)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Monthly audiobook equivalents
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {round2(result.monthlyEquivalents)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Fully completed: {result.fullAudiobooksPerMonth}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Yearly audiobook equivalents
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {round2(result.yearlyEquivalents)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Fully completed: {result.fullAudiobooksPerYear}
          </p>
        </div>
      </div>

      <div
        className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4"
        role="group"
        aria-label={`Progress toward next monthly audiobook: ${progress} percent`}
      >
        <p className="text-sm font-medium text-accent">
          Progress toward next audiobook (monthly)
        </p>
        <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-accent"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {progress}% of the next book after {result.fullAudiobooksPerMonth}{' '}
          complete equivalent{result.fullAudiobooksPerMonth === 1 ? '' : 's'}.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <Metric label="Efficiency" value={`${result.efficiencyPercent}%`} />
        <Metric label="Speed" value={`${result.playbackSpeed}×`} />
        <Metric
          label="Book length"
          value={`${result.audiobookLengthHours} hr`}
        />
      </div>

      {result.listeningDaysPerBook != null ? (
        <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 text-sm text-accent sm:px-4">
          <p className="font-medium">Time to finish one audiobook</p>
          <p className="mt-1">
            About {round2(result.listeningDaysPerBook)} listening day
            {result.listeningDaysPerBook === 1 ? '' : 's'}
            {result.calendarDaysPerBook != null &&
            result.listeningDaysPerWeek < 7
              ? ` (≈ ${round2(result.calendarDaysPerBook)} calendar days at ${result.listeningDaysPerWeek} days/week)`
              : ''}
            .
          </p>
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[260px] text-left text-sm">
          <caption className="bg-muted/40 px-3 py-2 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Playback duration for a {result.audiobookLengthHours}-hour book
          </caption>
          <thead>
            <tr className="border-t border-border text-xs text-muted-foreground">
              <th className="px-3 py-2 font-medium">Speed</th>
              <th className="px-3 py-2 font-medium">Duration</th>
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
