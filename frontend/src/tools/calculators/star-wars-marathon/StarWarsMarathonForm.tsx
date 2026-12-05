'use client';

import {
  STAR_WARS_CATALOG,
  isMovieLike,
  isSeries,
} from './catalog';
import { idsForPreset, resolveOrder } from './calculation';
import type {
  BreakPolicy,
  ContentPreset,
  DailyUnit,
  MarathonMode,
  StarWarsMarathonFieldErrors,
  StarWarsMarathonInput,
  ViewingOrder,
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
  input: StarWarsMarathonInput;
  errors: StarWarsMarathonFieldErrors;
  onChange: (next: StarWarsMarathonInput) => void;
}

export function StarWarsMarathonForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<StarWarsMarathonInput>) =>
    onChange({ ...input, ...patch });

  const applyPreset = (preset: ContentPreset) => {
    if (preset === 'custom') {
      set({ contentPreset: 'custom' });
      return;
    }
    const ids = idsForPreset(preset);
    set({
      contentPreset: preset,
      selectedIds: ids,
      customOrder: resolveOrder(ids, input.viewingOrder, ids),
      completedIds: input.completedIds.filter((id) => ids.includes(id)),
    });
  };

  const toggleId = (id: string) => {
    const selected = input.selectedIds.includes(id)
      ? input.selectedIds.filter((x) => x !== id)
      : [...input.selectedIds, id];
    const customOrder = input.customOrder.includes(id)
      ? input.customOrder.filter((x) => selected.includes(x))
      : [...input.customOrder.filter((x) => selected.includes(x)), id];
    set({
      selectedIds: selected,
      customOrder,
      contentPreset: 'custom',
      completedIds: input.completedIds.filter((x) => selected.includes(x)),
    });
  };

  const moveCustom = (id: string, dir: -1 | 1) => {
    const order = [...input.customOrder];
    const i = order.indexOf(id);
    if (i < 0) return;
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    [order[i], order[j]] = [order[j], order[i]];
    set({ customOrder: order, viewingOrder: 'custom', contentPreset: 'custom' });
  };

  const movies = STAR_WARS_CATALOG.filter(isMovieLike);
  const series = STAR_WARS_CATALOG.filter(isSeries);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Independent fan marathon planner. Theatrical movie defaults and labeled
        TV estimates—edit minutes anytime. Not affiliated with Lucasfilm or
        Disney.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Viewing order</p>
        <label className={labelClass} htmlFor="sw-order">
          Order preset
        </label>
        <select
          id="sw-order"
          className={inputClass}
          value={input.viewingOrder}
          onChange={(e) => {
            const viewingOrder = e.target.value as ViewingOrder;
            set({
              viewingOrder,
              customOrder: resolveOrder(
                input.selectedIds,
                viewingOrder,
                input.customOrder
              ),
            });
          }}
        >
          <option value="release">Release order</option>
          <option value="chronological">Chronological (simplified)</option>
          <option value="episode">Episode order (I–IX)</option>
          <option value="machete">Machete-inspired (fan)</option>
          <option value="custom">Custom order</option>
        </select>
        <p className={hintClass}>
          Machete skips Episode I. Chronological is title-level only—not
          scene-by-scene.
        </p>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Content selection</p>
        <label className={labelClass} htmlFor="sw-preset">
          Preset
        </label>
        <select
          id="sw-preset"
          className={inputClass}
          value={input.contentPreset}
          onChange={(e) => applyPreset(e.target.value as ContentPreset)}
        >
          <option value="skywalker">Skywalker Saga (9 films)</option>
          <option value="all-movies">All theatrical + animated film</option>
          <option value="movies-plus-clone-wars-film">
            Movies + Clone Wars film
          </option>
          <option value="live-action-series">Live-action series</option>
          <option value="animated-series">Animated series</option>
          <option value="all-content">All catalog titles</option>
          <option value="custom">Custom selection</option>
        </select>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            className="h-9 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent"
            onClick={() => applyPreset('all-content')}
          >
            Select all
          </button>
          <button
            type="button"
            className="h-9 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent"
            onClick={() =>
              set({
                selectedIds: [],
                customOrder: [],
                contentPreset: 'custom',
                completedIds: [],
              })
            }
          >
            Deselect all
          </button>
        </div>
        <p className={hintClass}>
          Selected: {input.selectedIds.length} title
          {input.selectedIds.length === 1 ? '' : 's'}
        </p>
        {errors.selection ? (
          <p className="mt-2 text-xs text-destructive" role="alert">
            {errors.selection}
          </p>
        ) : null}

        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Movies
        </p>
        <ul className="mt-2 max-h-56 space-y-2 overflow-y-auto sm:max-h-72">
          {movies.map((c) => {
            const on = input.selectedIds.includes(c.id);
            return (
              <li
                key={c.id}
                className="rounded-lg border border-border bg-white px-3 py-2"
              >
                <label className="flex items-start gap-2 text-sm text-accent">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={on}
                    onChange={() => toggleId(c.id)}
                  />
                  <span className="flex-1">
                    <span className="font-medium">{c.title}</span>
                    <span className="block text-xs text-muted-foreground">
                      {c.releaseYear} · default {c.totalRuntimeMinutes} min
                      {c.runtimeIsEstimate ? ' (estimate)' : ''}
                    </span>
                  </span>
                </label>
                {on ? (
                  <div className="mt-2 max-w-[10rem]">
                    <label className={labelClass} htmlFor={`rt-${c.id}`}>
                      Minutes
                    </label>
                    <input
                      id={`rt-${c.id}`}
                      type="number"
                      min={1}
                      className={inputClass}
                      value={input.runtimeOverrides[c.id] ?? ''}
                      onChange={(e) =>
                        set({
                          runtimeOverrides: {
                            ...input.runtimeOverrides,
                            [c.id]: e.target.value,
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

        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          TV series
        </p>
        <ul className="mt-2 max-h-56 space-y-2 overflow-y-auto sm:max-h-72">
          {series.map((c) => {
            const on = input.selectedIds.includes(c.id);
            return (
              <li
                key={c.id}
                className="rounded-lg border border-border bg-white px-3 py-2"
              >
                <label className="flex items-start gap-2 text-sm text-accent">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={on}
                    onChange={() => toggleId(c.id)}
                  />
                  <span className="flex-1">
                    <span className="font-medium">{c.title}</span>
                    <span className="block text-xs text-muted-foreground">
                      {c.seasonCount ?? '?'} season
                      {(c.seasonCount ?? 0) === 1 ? '' : 's'} · ~
                      {c.totalRuntimeMinutes} min (estimate)
                    </span>
                  </span>
                </label>
                {on ? (
                  <div className="mt-2 max-w-[10rem]">
                    <label className={labelClass} htmlFor={`rt-${c.id}`}>
                      Minutes
                    </label>
                    <input
                      id={`rt-${c.id}`}
                      type="number"
                      min={1}
                      className={inputClass}
                      value={input.runtimeOverrides[c.id] ?? ''}
                      onChange={(e) =>
                        set({
                          runtimeOverrides: {
                            ...input.runtimeOverrides,
                            [c.id]: e.target.value,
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
        {errors.runtimes ? (
          <p className="mt-2 text-xs text-destructive" role="alert">
            {errors.runtimes}
          </p>
        ) : null}

        {input.viewingOrder === 'custom' ? (
          <div className="mt-4">
            <p className="text-sm font-semibold text-accent">Custom playlist</p>
            <ul className="mt-2 space-y-1">
              {input.customOrder
                .filter((id) => input.selectedIds.includes(id))
                .map((id) => {
                  const c = STAR_WARS_CATALOG.find((x) => x.id === id);
                  return (
                    <li
                      key={id}
                      className="flex items-center gap-2 rounded-lg border border-border bg-white px-2 py-1.5 text-sm"
                    >
                      <span className="flex-1 text-accent">{c?.title ?? id}</span>
                      <button
                        type="button"
                        className="h-8 rounded border border-border px-2 text-xs"
                        aria-label={`Move ${c?.title ?? id} up`}
                        onClick={() => moveCustom(id, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="h-8 rounded border border-border px-2 text-xs"
                        aria-label={`Move ${c?.title ?? id} down`}
                        onClick={() => moveCustom(id, 1)}
                      >
                        ↓
                      </button>
                    </li>
                  );
                })}
            </ul>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Marathon mode</p>
        <div
          className="mt-2 grid grid-cols-2 gap-2"
          role="radiogroup"
          aria-label="Marathon mode"
        >
          {(
            [
              ['daily', 'Daily plan'],
              ['continuous', 'Continuous'],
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
              onClick={() => set({ mode: value as MarathonMode })}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sw-start">
              Start date
            </label>
            <input
              id="sw-start"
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
            <label className={labelClass} htmlFor="sw-time">
              Start time
            </label>
            <input
              id="sw-time"
              type="time"
              className={inputClass}
              value={input.startTime}
              onChange={(e) => set({ startTime: e.target.value })}
            />
            {errors.startTime ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.startTime}
              </p>
            ) : null}
          </div>
        </div>

        {input.mode === 'daily' ? (
          <>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="sw-daily">
                  Available watching time / day
                </label>
                <input
                  id="sw-daily"
                  type="number"
                  min={1}
                  className={inputClass}
                  value={input.dailyWatch}
                  onChange={(e) => set({ dailyWatch: e.target.value })}
                />
                {errors.dailyWatch ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.dailyWatch}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="sw-daily-unit">
                  Unit
                </label>
                <select
                  id="sw-daily-unit"
                  className={inputClass}
                  value={input.dailyWatchUnit}
                  onChange={(e) =>
                    set({ dailyWatchUnit: e.target.value as DailyUnit })
                  }
                >
                  <option value="minutes">Minutes</option>
                  <option value="hours">Hours</option>
                </select>
              </div>
            </div>
            <fieldset className="mt-3">
              <legend className={labelClass}>Watching days</legend>
              <div className="flex flex-wrap gap-2">
                {WEEKDAYS.map((label, i) => (
                  <label
                    key={label}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-white px-2 text-xs text-accent"
                  >
                    <input
                      type="checkbox"
                      checked={input.watchingWeekdays[i]}
                      onChange={() => {
                        const next = [...input.watchingWeekdays];
                        next[i] = !next[i];
                        set({ watchingWeekdays: next });
                      }}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-3 flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.keepTitlesIntact}
                onChange={(e) =>
                  set({ keepTitlesIntact: e.target.checked })
                }
              />
              Prefer whole titles per day (split only if longer than a day)
            </label>
          </>
        ) : (
          <div className="mt-3 space-y-2">
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.includeSleep}
                onChange={(e) => set({ includeSleep: e.target.checked })}
              />
              Include sleep nights between wake blocks
            </label>
            {input.includeSleep ? (
              <div className="max-w-[12rem]">
                <label className={labelClass} htmlFor="sw-sleep">
                  Sleep minutes / night
                </label>
                <input
                  id="sw-sleep"
                  type="number"
                  min={0}
                  className={inputClass}
                  value={input.sleepMinutes}
                  onChange={(e) => set({ sleepMinutes: e.target.value })}
                />
                {errors.sleepMinutes ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.sleepMinutes}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        )}
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Breaks</p>
        <label className={labelClass} htmlFor="sw-break-policy">
          Break policy
        </label>
        <select
          id="sw-break-policy"
          className={inputClass}
          value={input.breakPolicy}
          onChange={(e) =>
            set({ breakPolicy: e.target.value as BreakPolicy })
          }
        >
          <option value="none">No scheduled breaks</option>
          <option value="between-titles">Between titles</option>
          <option value="interval">Timed interval</option>
        </select>
        {input.breakPolicy !== 'none' ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="sw-break-dur">
                Break duration (min)
              </label>
              <input
                id="sw-break-dur"
                type="number"
                min={0}
                className={inputClass}
                value={input.breakDuration}
                onChange={(e) => set({ breakDuration: e.target.value })}
              />
              {errors.breakDuration ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.breakDuration}
                </p>
              ) : null}
            </div>
            {input.breakPolicy === 'interval' ? (
              <div>
                <label className={labelClass} htmlFor="sw-break-int">
                  Every N minutes
                </label>
                <input
                  id="sw-break-int"
                  type="number"
                  min={1}
                  className={inputClass}
                  value={input.breakInterval}
                  onChange={(e) => set({ breakInterval: e.target.value })}
                />
                {errors.breakInterval ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.breakInterval}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
