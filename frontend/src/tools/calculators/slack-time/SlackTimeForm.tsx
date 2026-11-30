'use client';

import {
  EXAMPLE_PRESETS,
  UNIT_LABELS,
  type CalculatorMode,
  type DurationUnit,
  type SlackCalendarMode,
  type SlackTimeFieldErrors,
  type SlackTimeInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: SlackTimeInput;
  errors: SlackTimeFieldErrors;
  onChange: (next: SlackTimeInput) => void;
}

export function SlackTimeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<SlackTimeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Slack (total float style) = Latest Start − Earliest Start. This tool does
        not build a full critical-path network or compute free float.
      </p>

      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Examples
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PRESETS.map((ex) => (
            <button
              key={ex.id}
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
              onClick={() =>
                set({
                  mode: ex.mode,
                  earliestStartDate: ex.earliestStartDate,
                  latestStartDate: ex.latestStartDate,
                  calendarMode: ex.calendarMode,
                  earliestDuration: ex.earliestDuration,
                  latestDuration: ex.latestDuration,
                  durationUnit: ex.durationUnit,
                  holidaysCsv: '',
                })
              }
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Calculation mode"
        className="grid grid-cols-2 gap-2"
      >
        {(
          [
            ['dates', 'Date-based'],
            ['duration', 'Duration-based'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={input.mode === value}
            className={`h-11 rounded-lg border text-sm font-medium ${
              input.mode === value
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-accent hover:bg-muted/20'
            }`}
            onClick={() => set({ mode: value as CalculatorMode })}
          >
            {label}
          </button>
        ))}
      </div>

      {input.mode === 'dates' ? (
        <>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="slack-est">
              Earliest Start Time (EST)
            </label>
            <input
              id="slack-est"
              type="date"
              className={`${inputClass} ${errors.earliestStartDate ? 'border-rose-400' : ''}`}
              value={input.earliestStartDate}
              onChange={(e) => set({ earliestStartDate: e.target.value })}
            />
            <p className={hintClass}>
              The earliest date an activity can begin, considering its
              predecessor activities and scheduling constraints.
            </p>
            {errors.earliestStartDate ? (
              <p className="mt-1 text-xs text-rose-600" role="alert">
                {errors.earliestStartDate}
              </p>
            ) : null}
          </div>

          <div className={sectionClass}>
            <label className={labelClass} htmlFor="slack-lst">
              Latest Start Time (LST)
            </label>
            <input
              id="slack-lst"
              type="date"
              className={`${inputClass} ${errors.latestStartDate ? 'border-rose-400' : ''}`}
              value={input.latestStartDate}
              onChange={(e) => set({ latestStartDate: e.target.value })}
            />
            <p className={hintClass}>
              The latest date an activity can begin without delaying the
              relevant project completion deadline.
            </p>
            {errors.latestStartDate ? (
              <p className="mt-1 text-xs text-rose-600" role="alert">
                {errors.latestStartDate}
              </p>
            ) : null}
          </div>

          <details className={sectionClass}>
            <summary className="cursor-pointer text-sm font-semibold text-accent">
              Calendar settings
            </summary>
            <div className="mt-3 space-y-3">
              <fieldset>
                <legend className={labelClass}>Day basis</legend>
                <div className="flex flex-wrap gap-3 text-sm">
                  {(
                    [
                      ['calendar', 'Calendar days'],
                      ['working', 'Working days only'],
                    ] as const
                  ).map(([value, label]) => (
                    <label key={value} className="inline-flex items-center gap-2">
                      <input
                        type="radio"
                        name="slack-calendar"
                        className="h-4 w-4"
                        checked={input.calendarMode === value}
                        onChange={() =>
                          set({ calendarMode: value as SlackCalendarMode })
                        }
                      />
                      {label}
                    </label>
                  ))}
                </div>
                <p className={hintClass}>
                  Working-day mode excludes Saturdays and Sundays by default.
                  Organization calendars may differ—list holidays below. Do not
                  assume public holidays for every locale.
                </p>
              </fieldset>
              {input.calendarMode === 'working' ? (
                <div>
                  <label className={labelClass} htmlFor="slack-holidays">
                    Optional holidays (YYYY-MM-DD, comma or newline separated)
                  </label>
                  <textarea
                    id="slack-holidays"
                    className={`min-h-[72px] w-full rounded-lg border border-border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring ${
                      errors.holidaysCsv ? 'border-rose-400' : ''
                    }`}
                    value={input.holidaysCsv}
                    onChange={(e) => set({ holidaysCsv: e.target.value })}
                    placeholder="2027-07-04"
                  />
                  {errors.holidaysCsv ? (
                    <p className="mt-1 text-xs text-rose-600" role="alert">
                      {errors.holidaysCsv}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
          </details>
        </>
      ) : (
        <div className={sectionClass}>
          <div className="mb-3">
            <label className={labelClass} htmlFor="slack-unit">
              Time unit
            </label>
            <select
              id="slack-unit"
              className={inputClass}
              value={input.durationUnit}
              onChange={(e) =>
                set({ durationUnit: e.target.value as DurationUnit })
              }
            >
              {(Object.keys(UNIT_LABELS) as DurationUnit[]).map((u) => (
                <option key={u} value={u}>
                  {UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="slack-es-dur">
                Earliest Start
              </label>
              <input
                id="slack-es-dur"
                type="number"
                inputMode="decimal"
                className={`${inputClass} ${errors.earliestDuration ? 'border-rose-400' : ''}`}
                value={input.earliestDuration}
                onChange={(e) => set({ earliestDuration: e.target.value })}
              />
              {errors.earliestDuration ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors.earliestDuration}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="slack-ls-dur">
                Latest Start
              </label>
              <input
                id="slack-ls-dur"
                type="number"
                inputMode="decimal"
                className={`${inputClass} ${errors.latestDuration ? 'border-rose-400' : ''}`}
                value={input.latestDuration}
                onChange={(e) => set({ latestDuration: e.target.value })}
              />
              {errors.latestDuration ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors.latestDuration}
                </p>
              ) : null}
            </div>
          </div>
          <p className={hintClass}>
            Slack = Latest − Earliest in the selected unit (not a full network
            schedule).
          </p>
        </div>
      )}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
