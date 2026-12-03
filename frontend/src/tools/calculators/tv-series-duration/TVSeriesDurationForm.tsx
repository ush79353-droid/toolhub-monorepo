'use client';

import type { ReactNode } from 'react';
import {
  EXAMPLE_PATCH,
  EXAMPLE_SKIP_PATCH,
  type CalculationMode,
  type DisplayUnit,
  type DurationUnit,
  type ScheduleMode,
  type SkipMode,
  type TVSeriesDurationInput,
  type TVSeriesFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

interface Props {
  input: TVSeriesDurationInput;
  errors: TVSeriesFieldErrors;
  onChange: (next: TVSeriesDurationInput) => void;
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

export function TVSeriesDurationForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<TVSeriesDurationInput>) =>
    onChange({ ...input, ...patch });

  const updateSeason = (
    id: string,
    patch: Partial<(typeof input.seasonRows)[0]>
  ) => {
    set({
      seasonRows: input.seasonRows.map((r) =>
        r.id === id ? { ...r, ...patch } : r
      ),
    });
  };

  const addSeason = () => {
    const n = input.seasonRows.length + 1;
    set({
      seasonRows: [
        ...input.seasonRows,
        {
          id: `s${Date.now()}`,
          seasonNumber: String(n),
          episodeCount: '10',
          averageMinutes: '45',
        },
      ],
    });
  };

  const removeSeason = (id: string) => {
    if (input.seasonRows.length <= 1) return;
    set({ seasonRows: input.seasonRows.filter((r) => r.id !== id) });
  };

  const toggleWeekday = (i: number) => {
    const next = [...input.readingWeekdays];
    next[i] = !next[i];
    set({ readingWeekdays: next });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate total series runtime from episode length, seasons, and optional
        skip/schedule settings. Continuous runtime is not the same as calendar
        days to finish.
      </p>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
          onClick={() => onChange({ ...input, ...EXAMPLE_PATCH })}
        >
          Load example (50 min · 10 × 8)
        </button>
        <button
          type="button"
          className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
          onClick={() => onChange({ ...input, ...EXAMPLE_SKIP_PATCH })}
        >
          Load skip-intro example
        </button>
      </div>

      <Section
        title="TV Series Details"
        open={input.seriesOpen}
        onToggle={() => set({ seriesOpen: !input.seriesOpen })}
      >
        <fieldset>
          <legend className={labelClass}>Duration mode</legend>
          <div className="flex flex-col gap-2 sm:flex-row">
            {(
              [
                ['average', 'Average episode duration'],
                ['per-season', 'Season-by-season'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="inline-flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="tvs-mode"
                  checked={input.calculationMode === value}
                  onChange={() =>
                    set({ calculationMode: value as CalculationMode })
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.calculationMode === 'average' ? (
          <>
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <div>
                <label className={labelClass} htmlFor="tvs-ep-dur">
                  Average Episode Duration
                </label>
                <input
                  id="tvs-ep-dur"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.episodeDuration}
                  onChange={(e) => set({ episodeDuration: e.target.value })}
                />
                {errors.episodeDuration ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.episodeDuration}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="tvs-unit">
                  Unit
                </label>
                <select
                  id="tvs-unit"
                  className={inputClass}
                  value={input.durationUnit}
                  onChange={(e) =>
                    set({ durationUnit: e.target.value as DurationUnit })
                  }
                >
                  <option value="seconds">Seconds</option>
                  <option value="minutes">Minutes</option>
                  <option value="hours">Hours</option>
                </select>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="tvs-eps">
                  Episodes Per Season
                </label>
                <input
                  id="tvs-eps"
                  type="number"
                  min={1}
                  step={1}
                  className={inputClass}
                  value={input.episodesPerSeason}
                  onChange={(e) => set({ episodesPerSeason: e.target.value })}
                />
                {errors.episodesPerSeason ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.episodesPerSeason}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="tvs-seasons">
                  Number of Seasons
                </label>
                <input
                  id="tvs-seasons"
                  type="number"
                  min={1}
                  step={1}
                  className={inputClass}
                  value={input.seasons}
                  onChange={(e) => set({ seasons: e.target.value })}
                />
                {errors.seasons ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.seasons}
                  </p>
                ) : null}
              </div>
            </div>
          </>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="tvs-display">
            Display total time as
          </label>
          <select
            id="tvs-display"
            className={inputClass}
            value={input.displayUnit}
            onChange={(e) =>
              set({ displayUnit: e.target.value as DisplayUnit })
            }
          >
            <option value="minutes">Minutes</option>
            <option value="hours">Hours</option>
            <option value="days">Days</option>
            <option value="weeks">Weeks</option>
          </select>
        </div>
      </Section>

      <Section
        title="Different Episode Durations"
        open={input.seasonsOpen}
        onToggle={() => set({ seasonsOpen: !input.seasonsOpen })}
      >
        {input.calculationMode !== 'per-season' ? (
          <p className={hintClass}>
            Switch to season-by-season mode above to edit per-season rows.
          </p>
        ) : (
          <>
            {input.seasonRows.map((row) => (
              <div
                key={row.id}
                className="grid gap-2 rounded-lg border border-border bg-white p-2 sm:grid-cols-4"
              >
                <div>
                  <label className={labelClass}>Season #</label>
                  <input
                    type="number"
                    min={1}
                    className={inputClass}
                    value={row.seasonNumber}
                    onChange={(e) =>
                      updateSeason(row.id, { seasonNumber: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Episodes</label>
                  <input
                    type="number"
                    min={1}
                    className={inputClass}
                    value={row.episodeCount}
                    onChange={(e) =>
                      updateSeason(row.id, { episodeCount: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Avg minutes</label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={row.averageMinutes}
                    onChange={(e) =>
                      updateSeason(row.id, { averageMinutes: e.target.value })
                    }
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    className="h-11 w-full rounded-lg border border-border text-xs text-accent"
                    onClick={() => removeSeason(row.id)}
                    disabled={input.seasonRows.length <= 1}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            {errors.seasons ? (
              <p className="text-xs text-destructive">{errors.seasons}</p>
            ) : null}
            <button
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent"
              onClick={addSeason}
            >
              Add season
            </button>
          </>
        )}
      </Section>

      <Section
        title="Advanced Episode Settings"
        open={input.advancedOpen}
        onToggle={() => set({ advancedOpen: !input.advancedOpen })}
      >
        <fieldset>
          <legend className={labelClass}>Episode duration meaning</legend>
          <div className="flex flex-col gap-2">
            {(
              [
                [
                  'subtract-from-full',
                  'Full runtime (subtract skips from episode length)',
                ],
                [
                  'content-only-add',
                  'Content only (add credits/intros unless skipped)',
                ],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="inline-flex items-start gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="tvs-skip-mode"
                  className="mt-1"
                  checked={input.skipMode === value}
                  onChange={() => set({ skipMode: value as SkipMode })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="tvs-intro">
              Opening credits (min)
            </label>
            <input
              id="tvs-intro"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.introMinutes}
              onChange={(e) => set({ introMinutes: e.target.value })}
            />
            {errors.introMinutes ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.introMinutes}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="tvs-credits">
              Ending credits (min)
            </label>
            <input
              id="tvs-credits"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.creditsMinutes}
              onChange={(e) => set({ creditsMinutes: e.target.value })}
            />
            {errors.creditsMinutes ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.creditsMinutes}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="tvs-recap">
              Recap (min)
            </label>
            <input
              id="tvs-recap"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.recapMinutes}
              onChange={(e) => set({ recapMinutes: e.target.value })}
            />
            {errors.recapMinutes ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.recapMinutes}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="inline-flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.skipIntro}
              onChange={(e) => set({ skipIntro: e.target.checked })}
            />
            Skip intro / opening credits
          </label>
          <label className="inline-flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.skipCredits}
              onChange={(e) => set({ skipCredits: e.target.checked })}
            />
            Skip ending credits
          </label>
          <label className="inline-flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.skipRecap}
              onChange={(e) => set({ skipRecap: e.target.checked })}
            />
            Skip recaps
          </label>
        </div>
        {errors.skip ? (
          <p className="text-xs text-destructive">{errors.skip}</p>
        ) : (
          <p className={hintClass}>
            Do not double-count: full-runtime mode subtracts skips; content-only
            mode adds extras you choose to include.
          </p>
        )}
      </Section>

      <Section
        title="How Long Will It Take to Finish?"
        open={input.scheduleOpen}
        onToggle={() => set({ scheduleOpen: !input.scheduleOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="tvs-sched">
            Scheduling method
          </label>
          <select
            id="tvs-sched"
            className={inputClass}
            value={input.scheduleMode}
            onChange={(e) =>
              set({ scheduleMode: e.target.value as ScheduleMode })
            }
          >
            <option value="episodes-per-day">Episodes per day</option>
            <option value="hours-per-day">Hours per day</option>
            <option value="episodes-per-week">Episodes per week</option>
            <option value="hours-per-week">Hours per week</option>
          </select>
        </div>

        {input.scheduleMode === 'episodes-per-day' ? (
          <div>
            <label className={labelClass} htmlFor="tvs-epd">
              Episodes per watching day
            </label>
            <input
              id="tvs-epd"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.episodesPerDay}
              onChange={(e) => set({ episodesPerDay: e.target.value })}
            />
            {errors.episodesPerDay ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.episodesPerDay}
              </p>
            ) : null}
          </div>
        ) : null}

        {input.scheduleMode === 'hours-per-day' ? (
          <div>
            <label className={labelClass} htmlFor="tvs-hpd">
              Hours per watching day
            </label>
            <input
              id="tvs-hpd"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.hoursPerDay}
              onChange={(e) => set({ hoursPerDay: e.target.value })}
            />
            {errors.hoursPerDay ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.hoursPerDay}
              </p>
            ) : null}
          </div>
        ) : null}

        {input.scheduleMode === 'episodes-per-week' ? (
          <div>
            <label className={labelClass} htmlFor="tvs-epw">
              Episodes per week
            </label>
            <input
              id="tvs-epw"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.episodesPerWeek}
              onChange={(e) => set({ episodesPerWeek: e.target.value })}
            />
            {errors.episodesPerWeek ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.episodesPerWeek}
              </p>
            ) : null}
          </div>
        ) : null}

        {input.scheduleMode === 'hours-per-week' ? (
          <div>
            <label className={labelClass} htmlFor="tvs-hpw">
              Hours per week
            </label>
            <input
              id="tvs-hpw"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.hoursPerWeek}
              onChange={(e) => set({ hoursPerWeek: e.target.value })}
            />
            {errors.hoursPerWeek ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.hoursPerWeek}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="tvs-sps">
              Episodes per binge session
            </label>
            <input
              id="tvs-sps"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.episodesPerSession}
              onChange={(e) => set({ episodesPerSession: e.target.value })}
            />
            {errors.episodesPerSession ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.episodesPerSession}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="tvs-spw">
              Sessions per week
            </label>
            <input
              id="tvs-spw"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.sessionsPerWeek}
              onChange={(e) => set({ sessionsPerWeek: e.target.value })}
            />
            {errors.sessionsPerWeek ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.sessionsPerWeek}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="tvs-brk">
              Break minutes / session
            </label>
            <input
              id="tvs-brk"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.breakMinutesPerSession}
              onChange={(e) =>
                set({ breakMinutesPerSession: e.target.value })
              }
            />
            {errors.breakMinutesPerSession ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.breakMinutesPerSession}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="tvs-start">
            Start date
          </label>
          <input
            id="tvs-start"
            type="date"
            className={inputClass}
            value={input.startDate}
            onChange={(e) => set({ startDate: e.target.value })}
          />
          {errors.startDate ? (
            <p className="mt-1 text-xs text-destructive">{errors.startDate}</p>
          ) : null}
        </div>

        <fieldset>
          <legend className={labelClass}>Watching days</legend>
          <div className="flex flex-wrap gap-2">
            {WEEKDAYS.map((label, i) => (
              <label
                key={label}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-2 py-1.5 text-xs text-accent"
              >
                <input
                  type="checkbox"
                  checked={input.readingWeekdays[i]}
                  onChange={() => toggleWeekday(i)}
                />
                {label}
              </label>
            ))}
          </div>
          {errors.weekdays ? (
            <p className="mt-1 text-xs text-destructive">{errors.weekdays}</p>
          ) : (
            <p className={hintClass}>
              Finish date walks calendar weekdays you select—not raw hour ÷ 24.
            </p>
          )}
        </fieldset>
      </Section>

      <Section
        title="Track Your Watching Progress"
        open={input.progressOpen}
        onToggle={() => set({ progressOpen: !input.progressOpen })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="tvs-done">
              Episodes already watched
            </label>
            <input
              id="tvs-done"
              type="number"
              min={0}
              step={1}
              className={inputClass}
              value={input.completedEpisodes}
              onChange={(e) => set({ completedEpisodes: e.target.value })}
            />
            {errors.completedEpisodes ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.completedEpisodes}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="tvs-partial">
              Minutes into current episode
            </label>
            <input
              id="tvs-partial"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.currentEpisodeMinutesWatched}
              onChange={(e) =>
                set({ currentEpisodeMinutesWatched: e.target.value })
              }
            />
            {errors.currentEpisodeMinutesWatched ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.currentEpisodeMinutesWatched}
              </p>
            ) : null}
          </div>
        </div>
      </Section>
    </div>
  );
}
