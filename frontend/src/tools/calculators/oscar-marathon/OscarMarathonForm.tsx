'use client';

import type { ReactNode } from 'react';
import {
  OSCAR_CATALOG,
  OSCAR_CATEGORY_LABELS,
  searchMovies,
  type OscarCategory,
} from './catalog';
import {
  defaultIdsForFocus,
  type BreakDurationPreset,
  type DailyHoursPreset,
  type MarathonFocus,
  type MealBreakMode,
  type MovieCountPreset,
  type OscarMarathonFieldErrors,
  type OscarMarathonInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-white px-3 py-3 shadow-sm sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

function Accordion({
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
        className="flex w-full items-center justify-between gap-2 text-left"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="text-sm font-semibold text-sky-800">{title}</span>
        <span
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sky-200 text-sky-700"
          aria-hidden
        >
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

interface Props {
  input: OscarMarathonInput;
  errors: OscarMarathonFieldErrors;
  onChange: (next: OscarMarathonInput) => void;
}

export function OscarMarathonForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<OscarMarathonInput>) =>
    onChange({ ...input, ...patch });

  const applyFocus = (focus: MarathonFocus) => {
    if (focus === 'personalized') {
      set({ focus });
      return;
    }
    const count =
      input.movieCountPreset === 'custom'
        ? Number(input.customMovieCount) || 5
        : Number(input.movieCountPreset);
    set({
      focus,
      selectedIds: defaultIdsForFocus(focus, count),
    });
  };

  const applyCount = (preset: MovieCountPreset) => {
    if (preset === 'custom') {
      set({ movieCountPreset: 'custom' });
      return;
    }
    const count = Number(preset);
    set({
      movieCountPreset: preset,
      selectedIds:
        input.focus === 'personalized'
          ? input.selectedIds.slice(0, count)
          : defaultIdsForFocus(input.focus, count),
    });
  };

  const toggleMovie = (id: string) => {
    const selected = input.selectedIds.includes(id)
      ? input.selectedIds.filter((x) => x !== id)
      : [...input.selectedIds, id];
    set({
      selectedIds: selected,
      focus: 'personalized',
      movieCountPreset: 'custom',
      customMovieCount: String(selected.length),
    });
  };

  const visible = searchMovies(input.searchQuery, input.filterCategory);

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">
        Plan an Oscar-winning film marathon with runtimes from a curated winners
        catalog. Independent tool — not affiliated with the Academy.
      </p>

      <Accordion
        title="Your Marathon Preferences"
        open={input.openPrefs}
        onToggle={() => set({ openPrefs: !input.openPrefs })}
      >
        <fieldset>
          <legend className={labelClass}>
            What type of Oscar movie marathon would you like?
          </legend>
          <div className="space-y-2">
            {(
              [
                ['best-picture', 'Best Picture winners'],
                ['all-categories', 'Oscar-winning movies across all categories'],
                ['actor-actress', 'Best Actor and Best Actress winners'],
                ['director', 'Best Director winners'],
                ['personalized', 'A personalized selection'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="oscar-focus"
                  checked={input.focus === value}
                  onChange={() => applyFocus(value as MarathonFocus)}
                  className="h-4 w-4 accent-primary"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="oscar-count">
            How many movies would you like to watch?
          </label>
          <select
            id="oscar-count"
            className={inputClass}
            value={input.movieCountPreset}
            onChange={(e) => applyCount(e.target.value as MovieCountPreset)}
          >
            <option value="3">3 movies</option>
            <option value="5">5 movies</option>
            <option value="10">10 movies</option>
            <option value="15">15 movies</option>
            <option value="20">20 movies</option>
            <option value="custom">Custom number</option>
          </select>
          {input.movieCountPreset === 'custom' ? (
            <input
              className={`${inputClass} mt-2`}
              type="number"
              min={1}
              max={50}
              value={input.customMovieCount}
              onChange={(e) => set({ customMovieCount: e.target.value })}
              aria-label="Custom movie count"
            />
          ) : null}
          {errors.customMovieCount ? (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {errors.customMovieCount}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="oscar-avail">
            How much time do you have available?
          </label>
          <select
            id="oscar-avail"
            className={inputClass}
            value={input.availability}
            onChange={(e) =>
              set({
                availability: e.target
                  .value as OscarMarathonInput['availability'],
              })
            }
          >
            <option value="one-day">One day</option>
            <option value="weekend">A weekend</option>
            <option value="one-week">One week</option>
            <option value="two-weeks">Two weeks</option>
            <option value="custom">Custom schedule</option>
          </select>
          <p className={hintClass}>
            Availability is contextual — daily viewing hours below drive the
            schedule math.
          </p>
        </div>
      </Accordion>

      <Accordion
        title="Your Viewing Preferences"
        open={input.openViewing}
        onToggle={() => set({ openViewing: !input.openViewing })}
      >
        <fieldset>
          <legend className={labelClass}>
            Do you want to include breaks between movies?
          </legend>
          <div className="flex flex-wrap gap-4">
            {(['yes', 'no'] as const).map((v) => (
              <label
                key={v}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="oscar-breaks"
                  checked={input.includeBreaks === (v === 'yes')}
                  onChange={() => set({ includeBreaks: v === 'yes' })}
                  className="h-4 w-4 accent-primary"
                />
                {v === 'yes' ? 'Yes' : 'No'}
              </label>
            ))}
          </div>
        </fieldset>

        {input.includeBreaks ? (
          <div>
            <label className={labelClass} htmlFor="oscar-break-dur">
              Break duration
            </label>
            <select
              id="oscar-break-dur"
              className={inputClass}
              value={input.breakPreset}
              onChange={(e) =>
                set({ breakPreset: e.target.value as BreakDurationPreset })
              }
            >
              <option value="5">5 minutes</option>
              <option value="10">10 minutes</option>
              <option value="15">15 minutes</option>
              <option value="20">20 minutes</option>
              <option value="30">30 minutes</option>
              <option value="custom">Custom duration</option>
            </select>
            {input.breakPreset === 'custom' ? (
              <input
                className={`${inputClass} mt-2`}
                type="number"
                min={0}
                max={180}
                value={input.customBreakMinutes}
                onChange={(e) => set({ customBreakMinutes: e.target.value })}
                aria-label="Custom break minutes"
              />
            ) : null}
            {errors.customBreak ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.customBreak}
              </p>
            ) : null}
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="oscar-meals">
            Would you like to include meal breaks?
          </label>
          <select
            id="oscar-meals"
            className={inputClass}
            value={input.mealBreaks}
            onChange={(e) =>
              set({ mealBreaks: e.target.value as MealBreakMode })
            }
          >
            <option value="none">No meal breaks</option>
            <option value="lunch">Lunch break (45 min / day)</option>
            <option value="dinner">Dinner break (60 min / day)</option>
            <option value="both">Lunch and dinner breaks</option>
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="oscar-daily">
            What is your preferred daily viewing time?
          </label>
          <select
            id="oscar-daily"
            className={inputClass}
            value={input.dailyHoursPreset}
            onChange={(e) =>
              set({ dailyHoursPreset: e.target.value as DailyHoursPreset })
            }
          >
            <option value="2">2 hours</option>
            <option value="3">3 hours</option>
            <option value="4">4 hours</option>
            <option value="6">6 hours</option>
            <option value="8">8 hours</option>
            <option value="custom">Custom hours</option>
          </select>
          {input.dailyHoursPreset === 'custom' ? (
            <input
              className={`${inputClass} mt-2`}
              type="number"
              min={0.5}
              max={24}
              step="0.5"
              value={input.customDailyHours}
              onChange={(e) => set({ customDailyHours: e.target.value })}
              aria-label="Custom daily hours"
            />
          ) : null}
          {errors.customDaily ? (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {errors.customDaily}
            </p>
          ) : null}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="oscar-start">
              Start date (optional)
            </label>
            <input
              id="oscar-start"
              type="date"
              className={inputClass}
              value={input.startDate}
              onChange={(e) => set({ startDate: e.target.value })}
            />
            {errors.startDate ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.startDate}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="oscar-time">
              Daily start time
            </label>
            <input
              id="oscar-time"
              type="time"
              className={inputClass}
              value={input.startTime}
              onChange={(e) => set({ startTime: e.target.value })}
            />
          </div>
        </div>
      </Accordion>

      <Accordion
        title="Find Your Marathon Schedule"
        open={input.openSchedule}
        onToggle={() => set({ openSchedule: !input.openSchedule })}
      >
        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="oscar-search">
              Search movies
            </label>
            <input
              id="oscar-search"
              className={inputClass}
              value={input.searchQuery}
              placeholder="Title, year, or award…"
              onChange={(e) => set({ searchQuery: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="oscar-cat">
              Award category filter
            </label>
            <select
              id="oscar-cat"
              className={inputClass}
              value={input.filterCategory}
              onChange={(e) =>
                set({
                  filterCategory: e.target.value as OscarCategory | 'all',
                })
              }
            >
              <option value="all">All categories</option>
              {(Object.keys(OSCAR_CATEGORY_LABELS) as OscarCategory[]).map(
                (c) => (
                  <option key={c} value={c}>
                    {OSCAR_CATEGORY_LABELS[c]}
                  </option>
                ),
              )}
            </select>
          </div>
        </div>

        <p className={hintClass}>
          Selected: {input.selectedIds.length} · Catalog size:{' '}
          {OSCAR_CATALOG.length} winners
        </p>
        {errors.selection ? (
          <p className="text-xs text-destructive" role="alert">
            {errors.selection}
          </p>
        ) : null}

        <ul className="max-h-72 space-y-2 overflow-y-auto">
          {visible.map((m) => {
            const on = input.selectedIds.includes(m.id);
            return (
              <li
                key={m.id}
                className="rounded-lg border border-border bg-muted/20 px-3 py-2"
              >
                <label className="flex items-start gap-2 text-sm text-accent">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={on}
                    onChange={() => toggleMovie(m.id)}
                  />
                  <span className="flex-1">
                    <span className="font-medium">{m.title}</span>
                    <span className="block text-xs text-muted-foreground">
                      {m.releaseYear} · {m.runtimeMinutes} min · {m.awardLabel}
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </Accordion>
    </div>
  );
}
