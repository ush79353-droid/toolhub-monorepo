'use client';

import {
  BOOK_CATALOG,
  MOVIE_CATALOG,
  PUBLICATION_ORDER,
  type CalcMode,
  type DailyUnit,
  type LordOfTheRingsFieldErrors,
  type LordOfTheRingsInput,
  type MovieEdition,
  type ReadingOrderPreset,
  type ReadingSpeedPreset,
  type ScheduleMode,
  type SpeedUnit,
} from './types';
import { runtimesForEdition } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

interface Props {
  input: LordOfTheRingsInput;
  errors: LordOfTheRingsFieldErrors;
  onChange: (next: LordOfTheRingsInput) => void;
}

export function LordOfTheRingsForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<LordOfTheRingsInput>) =>
    onChange({ ...input, ...patch });

  const toggleBook = (id: string) => {
    const selected = input.selectedBooks.includes(id)
      ? input.selectedBooks.filter((x) => x !== id)
      : [...input.selectedBooks, id];
    set({ selectedBooks: selected });
  };

  const toggleMovie = (id: string) => {
    const selected = input.selectedMovies.includes(id)
      ? input.selectedMovies.filter((x) => x !== id)
      : [...input.selectedMovies, id];
    set({ selectedMovies: selected });
  };

  const moveCustom = (id: string, dir: -1 | 1) => {
    const order = [...input.customBookOrder];
    const i = order.indexOf(id);
    if (i < 0) return;
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    [order[i], order[j]] = [order[j], order[i]];
    set({ customBookOrder: order, readingOrderPreset: 'custom' });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Independent fan planner for reading and film marathon estimates. Not an
        official franchise product. Page counts and runtimes are editable
        defaults.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">What are you planning?</p>
        <div
          className="mt-2 grid grid-cols-3 gap-2"
          role="radiogroup"
          aria-label="Calculator mode"
        >
          {(
            [
              ['books', 'Books'],
              ['movies', 'Movies'],
              ['both', 'Both'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={input.mode === value}
              className={`h-11 rounded-lg border text-sm font-medium ${
                input.mode === value
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
              onClick={() => set({ mode: value as CalcMode })}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {(input.mode === 'books' || input.mode === 'both') && (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">Books</p>
          <p className={hintClass}>
            Page counts are illustrative—edit them for your edition.
          </p>
          <ul className="mt-3 space-y-2">
            {BOOK_CATALOG.map((b) => {
              const on = input.selectedBooks.includes(b.id);
              return (
                <li
                  key={b.id}
                  className="rounded-lg border border-border bg-white px-3 py-2"
                >
                  <label className="flex items-start gap-2 text-sm text-accent">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={on}
                      onChange={() => toggleBook(b.id)}
                    />
                    <span className="flex-1">
                      <span className="font-medium">{b.title}</span>
                      <span className="block text-xs text-muted-foreground">
                        {b.editionNote}
                      </span>
                    </span>
                  </label>
                  {on ? (
                    <div className="mt-2 max-w-[10rem]">
                      <label className={labelClass} htmlFor={`pages-${b.id}`}>
                        Pages
                      </label>
                      <input
                        id={`pages-${b.id}`}
                        type="number"
                        min={1}
                        step={1}
                        className={inputClass}
                        value={input.bookPages[b.id] ?? ''}
                        onChange={(e) =>
                          set({
                            bookPages: {
                              ...input.bookPages,
                              [b.id]: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
          {errors.books ? (
            <p className="mt-2 text-xs text-destructive" role="alert">
              {errors.books}
            </p>
          ) : null}

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="lotr-order">
                Reading order
              </label>
              <select
                id="lotr-order"
                className={inputClass}
                value={input.readingOrderPreset}
                onChange={(e) =>
                  set({
                    readingOrderPreset: e.target.value as ReadingOrderPreset,
                  })
                }
              >
                <option value="publication">Publication order</option>
                <option value="main-story">Main trilogy order</option>
                <option value="custom">Custom order</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="lotr-speed">
                Reading speed
              </label>
              <select
                id="lotr-speed"
                className={inputClass}
                value={input.speedPreset}
                onChange={(e) =>
                  set({ speedPreset: e.target.value as ReadingSpeedPreset })
                }
              >
                <option value="leisurely">Leisurely (~0.35 pages/min)</option>
                <option value="normal">Normal (~0.5 pages/min)</option>
                <option value="fast">Fast (~0.75 pages/min)</option>
                <option value="custom">Custom</option>
              </select>
            </div>
          </div>

          {input.speedPreset === 'custom' ? (
            <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
              <div>
                <label className={labelClass} htmlFor="lotr-custom-speed">
                  Custom speed
                </label>
                <input
                  id="lotr-custom-speed"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.customSpeed}
                  onChange={(e) => set({ customSpeed: e.target.value })}
                />
                {errors.customSpeed ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.customSpeed}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="lotr-speed-unit">
                  Unit
                </label>
                <select
                  id="lotr-speed-unit"
                  className={inputClass}
                  value={input.speedUnit}
                  onChange={(e) =>
                    set({ speedUnit: e.target.value as SpeedUnit })
                  }
                >
                  <option value="ppm">pages / minute</option>
                  <option value="pph">pages / hour</option>
                </select>
              </div>
            </div>
          ) : null}

          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="lotr-daily-read">
                Daily reading time
              </label>
              <input
                id="lotr-daily-read"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.dailyReading}
                onChange={(e) => set({ dailyReading: e.target.value })}
              />
              {errors.dailyReading ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.dailyReading}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="lotr-daily-read-unit">
                Unit
              </label>
              <select
                id="lotr-daily-read-unit"
                className={inputClass}
                value={input.dailyReadingUnit}
                onChange={(e) =>
                  set({ dailyReadingUnit: e.target.value as DailyUnit })
                }
              >
                <option value="minutes">minutes</option>
                <option value="hours">hours</option>
              </select>
            </div>
          </div>

          {input.mode === 'books' ? (
            <div className="mt-3">
              <label className={labelClass} htmlFor="lotr-read-start">
                Reading start date
              </label>
              <input
                id="lotr-read-start"
                type="date"
                className={inputClass}
                value={input.readingStartDate}
                onChange={(e) => set({ readingStartDate: e.target.value })}
              />
              {errors.readingStartDate ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.readingStartDate}
                </p>
              ) : null}
            </div>
          ) : null}

          <WeekdayPicker
            label="Reading days"
            value={input.readingWeekdays}
            onChange={(readingWeekdays) => set({ readingWeekdays })}
          />

          {input.readingOrderPreset === 'custom' ? (
            <div className="mt-3">
              <p className="text-sm font-medium text-accent">Custom book order</p>
              <ul className="mt-2 space-y-1">
                {(input.customBookOrder.length
                  ? input.customBookOrder
                  : [...PUBLICATION_ORDER]
                ).map((id) => {
                  const b = BOOK_CATALOG.find((x) => x.id === id);
                  if (!b || !input.selectedBooks.includes(id)) return null;
                  return (
                    <li
                      key={id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-border bg-white px-2 py-1.5 text-sm"
                    >
                      <span>{b.title}</span>
                      <span className="flex gap-1">
                        <button
                          type="button"
                          className="h-8 w-8 rounded border border-border"
                          aria-label={`Move ${b.title} up`}
                          onClick={() => moveCustom(id, -1)}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="h-8 w-8 rounded border border-border"
                          aria-label={`Move ${b.title} down`}
                          onClick={() => moveCustom(id, 1)}
                        >
                          ↓
                        </button>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>
      )}

      {(input.mode === 'movies' || input.mode === 'both') && (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">Movies</p>
          <div className="mt-2">
            <label className={labelClass} htmlFor="lotr-edition">
              Edition defaults
            </label>
            <select
              id="lotr-edition"
              className={inputClass}
              value={input.movieEdition}
              onChange={(e) => {
                const movieEdition = e.target.value as MovieEdition;
                set({
                  movieEdition,
                  movieRuntimes: runtimesForEdition(movieEdition),
                });
              }}
            >
              <option value="theatrical">Theatrical</option>
              <option value="extended">Extended</option>
            </select>
            <p className={hintClass}>
              Changing edition resets runtimes to documented defaults; you can
              still edit each film.
            </p>
          </div>
          <ul className="mt-3 space-y-2">
            {MOVIE_CATALOG.map((m) => {
              const on = input.selectedMovies.includes(m.id);
              return (
                <li
                  key={m.id}
                  className="rounded-lg border border-border bg-white px-3 py-2"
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
                        {m.runtimeSource}
                      </span>
                    </span>
                  </label>
                  {on ? (
                    <div className="mt-2 max-w-[10rem]">
                      <label className={labelClass} htmlFor={`rt-${m.id}`}>
                        Runtime (min)
                      </label>
                      <input
                        id={`rt-${m.id}`}
                        type="number"
                        min={1}
                        step="any"
                        className={inputClass}
                        value={input.movieRuntimes[m.id] ?? ''}
                        onChange={(e) =>
                          set({
                            movieRuntimes: {
                              ...input.movieRuntimes,
                              [m.id]: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
          {errors.movies ? (
            <p className="mt-2 text-xs text-destructive" role="alert">
              {errors.movies}
            </p>
          ) : null}

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="lotr-break">
                Break duration (min)
              </label>
              <input
                id="lotr-break"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.breakMinutes}
                onChange={(e) => set({ breakMinutes: e.target.value })}
              />
              {errors.breakMinutes ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.breakMinutes}
                </p>
              ) : null}
            </div>
            <label className="mt-6 flex items-start gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="mt-1"
                checked={input.breakAfterEachMovie}
                onChange={(e) =>
                  set({ breakAfterEachMovie: e.target.checked })
                }
              />
              <span>
                Add a break after each movie except the last
                <span className="block text-xs text-muted-foreground">
                  No automatic break after the final film.
                </span>
              </span>
            </label>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="lotr-daily-watch">
                Daily watching availability
              </label>
              <input
                id="lotr-daily-watch"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.dailyWatching}
                onChange={(e) => set({ dailyWatching: e.target.value })}
              />
              {errors.dailyWatching ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.dailyWatching}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="lotr-daily-watch-unit">
                Unit
              </label>
              <select
                id="lotr-daily-watch-unit"
                className={inputClass}
                value={input.dailyWatchingUnit}
                onChange={(e) =>
                  set({ dailyWatchingUnit: e.target.value as DailyUnit })
                }
              >
                <option value="minutes">minutes</option>
                <option value="hours">hours</option>
              </select>
            </div>
          </div>

          {input.mode === 'movies' ? (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="lotr-movie-start">
                  Watching start date
                </label>
                <input
                  id="lotr-movie-start"
                  type="date"
                  className={inputClass}
                  value={input.movieStartDate}
                  onChange={(e) => set({ movieStartDate: e.target.value })}
                />
                {errors.movieStartDate ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.movieStartDate}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="lotr-movie-time">
                  Start time
                </label>
                <input
                  id="lotr-movie-time"
                  type="time"
                  className={inputClass}
                  value={input.movieStartTime}
                  onChange={(e) => set({ movieStartTime: e.target.value })}
                />
                {errors.movieStartTime ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.movieStartTime}
                  </p>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="mt-3">
              <label className={labelClass} htmlFor="lotr-movie-time-both">
                Watching start time (each session day)
              </label>
              <input
                id="lotr-movie-time-both"
                type="time"
                className={inputClass}
                value={input.movieStartTime}
                onChange={(e) => set({ movieStartTime: e.target.value })}
              />
            </div>
          )}

          <WeekdayPicker
            label="Watching days"
            value={input.watchingWeekdays}
            onChange={(watchingWeekdays) => set({ watchingWeekdays })}
          />
        </div>
      )}

      {input.mode === 'both' ? (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">Combined schedule</p>
          <div className="mt-3">
            <label className={labelClass} htmlFor="lotr-both-start">
              Journey start date
            </label>
            <input
              id="lotr-both-start"
              type="date"
              className={inputClass}
              value={input.bothStartDate}
              onChange={(e) => set({ bothStartDate: e.target.value })}
            />
            {errors.bothStartDate ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.bothStartDate}
              </p>
            ) : null}
          </div>
          <div className="mt-3">
            <label className={labelClass} htmlFor="lotr-sched">
              Scheduling preference
            </label>
            <select
              id="lotr-sched"
              className={inputClass}
              value={input.scheduleMode}
              onChange={(e) =>
                set({ scheduleMode: e.target.value as ScheduleMode })
              }
            >
              <option value="sequential">
                Sequential — finish reading, then watch
              </option>
              <option value="parallel">
                Parallel — read and watch on shared days
              </option>
              <option value="custom">
                Custom — separate reading/watching weekdays
              </option>
            </select>
          </div>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}

function WeekdayPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean[];
  onChange: (next: boolean[]) => void;
}) {
  return (
    <fieldset className="mt-3">
      <legend className="text-[13px] font-medium text-accent">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {WEEKDAYS.map((d, i) => (
          <label
            key={d}
            className={`inline-flex h-9 cursor-pointer items-center rounded-lg border px-2.5 text-xs ${
              value[i]
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border bg-white text-muted-foreground'
            }`}
          >
            <input
              type="checkbox"
              className="sr-only"
              checked={value[i]}
              onChange={() => {
                const next = [...value];
                next[i] = !next[i];
                onChange(next);
              }}
            />
            {d}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
