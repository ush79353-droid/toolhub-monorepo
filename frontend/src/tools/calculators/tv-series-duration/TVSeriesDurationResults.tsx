'use client';

import { round2 } from './calculation';
import type { TVSeriesDurationResult } from './types';

interface Props {
  result: TVSeriesDurationResult | null;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export function TVSeriesDurationResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter episode duration, episodes per season, and seasons to estimate
        total watch time.
      </div>
    );
  }

  const hoursMax = Math.max(
    1,
    ...result.seasons.map((s) => s.totalHours)
  );
  const rawVsAdjMax = Math.max(
    1,
    result.totalMinutesRaw,
    result.adjustedTotalMinutes
  );
  const progress = result.progressPercentage;

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Total series runtime
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {result.formattedRuntime}
        </p>
        <p className="mt-1 text-sm text-white/85">
          {result.totalEpisodes} episodes · {result.totalHours} hours continuous
        </p>
      </div>

      {result.warnings.map((w) => (
        <p
          key={w}
          className="rounded-lg border border-border bg-muted/20 px-3 py-2 text-xs text-muted-foreground"
        >
          {w}
        </p>
      ))}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric label="Episodes" value={String(result.totalEpisodes)} />
        <Metric
          label={`Displayed (${result.displayUnit})`}
          value={String(result.displayedTotal)}
        />
        <Metric
          label="Adjusted runtime"
          value={result.adjustedFormatted}
        />
        <Metric label="Time saved" value={result.timeSavedFormatted} />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric label="Minutes" value={String(result.totalMinutesRaw)} />
        <Metric label="Hours" value={String(result.totalHours)} />
        <Metric label="Days (24h)" value={String(result.totalDays)} />
        <Metric label="Weeks" value={String(result.totalWeeks)} />
      </div>

      {(result.requiredViewingDays != null ||
        result.estimatedFinishDate ||
        result.sessionsRequired != null) && (
        <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
          <p className="text-sm font-semibold text-accent">Viewing plan</p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            {result.requiredViewingDays != null ? (
              <li>
                Scheduled viewing days:{' '}
                <span className="font-medium text-accent">
                  {result.requiredViewingDays}
                </span>
              </li>
            ) : null}
            {result.episodesPerWeekEffective != null ? (
              <li>
                Episodes / week (effective):{' '}
                {result.episodesPerWeekEffective}
              </li>
            ) : null}
            {result.hoursPerWeekEffective != null ? (
              <li>Hours / week (effective): {result.hoursPerWeekEffective}</li>
            ) : null}
            {result.sessionsRequired != null ? (
              <li>
                Binge sessions needed: {result.sessionsRequired}
                {result.bingeWeeks != null
                  ? ` (~${result.bingeWeeks} weeks at your session rate)`
                  : ''}
              </li>
            ) : null}
            {result.estimatedFinishDate ? (
              <li>
                Estimated finish date:{' '}
                <span className="font-medium text-accent">
                  {result.estimatedFinishDate}
                </span>
              </li>
            ) : null}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">
            Calendar completion ≠ continuous watch time.
          </p>
        </div>
      )}

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Completed versus remaining episodes"
      >
        <p className="text-sm font-semibold text-accent">Watching progress</p>
        <div className="mt-3 flex items-center gap-4">
          <div
            className="relative h-20 w-20 shrink-0 rounded-full"
            style={{
              background: `conic-gradient(var(--primary, #0d9488) ${progress}%, #e5e7eb 0)`,
            }}
            aria-hidden
          >
            <div className="absolute inset-2 flex items-center justify-center rounded-full bg-white text-xs font-semibold text-accent">
              {round2(progress)}%
            </div>
          </div>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>Completed: {result.completedEpisodes}</li>
            <li>Remaining: {result.remainingEpisodes}</li>
            <li>Left to watch: {result.remainingFormatted}</li>
          </ul>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary/80"
            style={{ width: `${Math.min(100, progress)}%` }}
          />
        </div>
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Watching time by season in hours"
      >
        <p className="text-sm font-semibold text-accent">
          Watching time by season
        </p>
        <ul className="mt-3 space-y-2">
          {result.seasons.map((s) => (
            <li key={s.seasonNumber}>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>
                  Season {s.seasonNumber} · {s.episodeCount} eps ·{' '}
                  {s.averageMinutes} min avg
                </span>
                <span>{s.totalHours} h</span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary/80"
                  style={{
                    width: `${Math.min(100, (s.totalHours / hoursMax) * 100)}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Original versus adjusted runtime"
      >
        <p className="text-sm font-semibold text-accent">
          Original vs adjusted runtime
        </p>
        <ul className="mt-3 space-y-2">
          {(
            [
              ['Original', result.totalMinutesRaw],
              ['Adjusted', result.adjustedTotalMinutes],
            ] as const
          ).map(([label, mins]) => (
            <li key={label}>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{label}</span>
                <span>{round2(mins / 60)} h</span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{
                    width: `${Math.min(100, (mins / rawVsAdjMax) * 100)}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">
          Effective episode: {result.effectiveEpisodeMinutes ?? '—'} min · skip
          per episode: {result.skipPerEpisodeMinutes} min
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          What does your watching time equal?
        </p>
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          <li>~{result.workday8hEquiv} eight-hour workdays</li>
          <li>~{result.movie2hEquiv} two-hour movies</li>
          <li>
            {result.totalDays} continuous 24-hour days · {result.totalWeeks}{' '}
            weeks
          </li>
        </ul>
      </div>

      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-3 py-3"
        role="img"
        aria-label="Weekday watching schedule reminder"
      >
        <p className="text-sm font-semibold text-accent">
          Weekly watching schedule
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Finish date uses selected weekdays (
          {WEEKDAYS.join(' / ')}). Session timing within a day is not modeled.
        </p>
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
