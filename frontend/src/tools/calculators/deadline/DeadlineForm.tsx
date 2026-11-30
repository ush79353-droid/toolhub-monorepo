'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  ADJUSTMENT_LABELS,
  CALC_MODE_LABELS,
  DAY_TYPE_LABELS,
  DIRECTION_LABELS,
  DURATION_UNIT_LABELS,
  WEEKDAY_LABELS,
  type Adjustment,
  type CalcMode,
  type DayType,
  type DeadlineFieldErrors,
  type DeadlineInput,
  type Direction,
  type DurationUnit,
  type Weekday,
} from './types';
import { isValidIsoDate, normalizeHolidays } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

interface Props {
  input: DeadlineInput;
  errors: DeadlineFieldErrors;
  onChange: (next: DeadlineInput) => void;
}

export function DeadlineForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<DeadlineInput>) =>
    onChange({ ...input, ...patch });

  const toggleWeekend = (day: Weekday) => {
    const has = input.weekendDays.includes(day);
    const next = has
      ? input.weekendDays.filter((d) => d !== day)
      : [...input.weekendDays, day].sort((a, b) => a - b);
    set({ weekendDays: next as Weekday[] });
  };

  const addHoliday = () => {
    const draft = input.holidayDraft.trim();
    if (!isValidIsoDate(draft)) return;
    set({
      customHolidays: normalizeHolidays([...input.customHolidays, draft]),
      holidayDraft: '',
    });
  };

  const removeHoliday = (iso: string) => {
    set({
      customHolidays: input.customHolidays.filter((h) => h !== iso),
    });
  };

  const startLabel =
    input.calcMode === 'findStart' ? 'Deadline date' : 'Start date';

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className={labelClass}>
          Mode
          <InfoTooltip text="Calculate a deadline, count days between two dates, or reverse-solve the required start date." />
        </p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(CALC_MODE_LABELS) as CalcMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => set({ calcMode: mode })}
              className={`rounded-lg border px-3 py-2 text-xs font-semibold sm:text-sm ${
                input.calcMode === mode
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-white text-accent'
              }`}
            >
              {CALC_MODE_LABELS[mode]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="dl-start">
            {startLabel}
          </label>
          <FieldShell error={errors.startDate}>
            <input
              id="dl-start"
              type="date"
              className={inputClass}
              value={input.startDate}
              onChange={(e) => {
                const v = e.target.value;
                set({
                  startDate: v,
                  calendarMonth: v.length >= 7 ? v.slice(0, 7) : input.calendarMonth,
                });
              }}
            />
          </FieldShell>
          {errors.startDate ? (
            <p className="mt-1 text-xs text-rose-600">{errors.startDate}</p>
          ) : null}
        </div>

        {input.calcMode === 'daysBetween' ? (
          <div>
            <label className={labelClass} htmlFor="dl-end">
              End date
            </label>
            <FieldShell error={errors.endDate}>
              <input
                id="dl-end"
                type="date"
                className={inputClass}
                value={input.endDate}
                onChange={(e) => set({ endDate: e.target.value })}
              />
            </FieldShell>
            {errors.endDate ? (
              <p className="mt-1 text-xs text-rose-600">{errors.endDate}</p>
            ) : null}
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="dl-duration">
              Time to deadline
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.duration}>
                <input
                  id="dl-duration"
                  type="text"
                  inputMode="numeric"
                  className={inputClass}
                  value={input.duration}
                  onChange={(e) => set({ duration: e.target.value })}
                  placeholder="30"
                />
              </FieldShell>
              <select
                className={selectClass}
                aria-label="Duration unit"
                value={input.unit}
                onChange={(e) =>
                  set({ unit: e.target.value as DurationUnit })
                }
              >
                {(Object.keys(DURATION_UNIT_LABELS) as DurationUnit[]).map(
                  (u) => (
                    <option key={u} value={u}>
                      {DURATION_UNIT_LABELS[u]}
                    </option>
                  )
                )}
              </select>
            </div>
            {errors.duration ? (
              <p className="mt-1 text-xs text-rose-600">{errors.duration}</p>
            ) : null}
          </div>
        )}
      </div>

      {input.calcMode !== 'daysBetween' ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className={labelClass}>
                Before or after
                <InfoTooltip text="After moves forward from the start date; Before moves backward." />
              </p>
              <div className="flex gap-2">
                {(Object.keys(DIRECTION_LABELS) as Direction[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => set({ direction: d })}
                    className={`h-11 flex-1 rounded-lg border text-sm font-semibold ${
                      input.direction === d
                        ? 'border-accent bg-accent text-white'
                        : 'border-border bg-white text-accent'
                    }`}
                  >
                    {DIRECTION_LABELS[d]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className={labelClass}>
                Day type
                <InfoTooltip text="Calendar days include weekends. Business days skip weekends and selected holidays." />
              </p>
              <div className="flex gap-2">
                {(Object.keys(DAY_TYPE_LABELS) as DayType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() =>
                      set({
                        dayType: t,
                        unit: t === 'business' ? 'days' : input.unit,
                      })
                    }
                    className={`h-11 flex-1 rounded-lg border text-sm font-semibold ${
                      input.dayType === t
                        ? 'border-accent bg-accent text-white'
                        : 'border-border bg-white text-accent'
                    }`}
                  >
                    {DAY_TYPE_LABELS[t]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={sectionClass}>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-border"
                checked={input.includeStart}
                onChange={(e) => set({ includeStart: e.target.checked })}
              />
              Include start date as day 1
              <InfoTooltip text="Default excludes the start date. Including start counts it as day 1 when eligible." />
            </label>
          </div>
        </>
      ) : null}

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          onClick={() => set({ showAdvanced: !input.showAdvanced })}
          aria-expanded={input.showAdvanced}
        >
          Advanced counting rules
          <span aria-hidden>{input.showAdvanced ? '−' : '+'}</span>
        </button>
        {input.showAdvanced ? (
          <div className="mt-3 space-y-4">
            <div>
              <p className={labelClass}>
                Non-working weekdays
                <InfoTooltip text="Default Saturday + Sunday. Customize for regional weekend patterns." />
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [0, 1, 2, 3, 4, 5, 6] as Weekday[]
                ).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => toggleWeekend(d)}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold ${
                      input.weekendDays.includes(d)
                        ? 'border-rose-400 bg-rose-50 text-rose-700'
                        : 'border-border bg-white text-accent'
                    }`}
                  >
                    {WEEKDAY_LABELS[d]}
                  </button>
                ))}
              </div>
              {errors.weekendDays ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.weekendDays}
                </p>
              ) : (
                <p className="mt-1 text-xs text-muted-foreground">
                  Highlighted days are excluded as non-working.
                </p>
              )}
            </div>

            <div>
              <p className={labelClass}>
                Custom holidays
                <InfoTooltip text="Add specific holiday dates to exclude. Official jurisdiction calendars are not invented here." />
              </p>
              <div className="flex gap-2">
                <FieldShell error={errors.customHolidays}>
                  <input
                    type="date"
                    className={inputClass}
                    value={input.holidayDraft}
                    onChange={(e) => set({ holidayDraft: e.target.value })}
                    aria-label="Holiday date to add"
                  />
                </FieldShell>
                <button
                  type="button"
                  onClick={addHoliday}
                  className="h-11 shrink-0 rounded-lg border border-border bg-white px-3 text-sm font-semibold text-accent"
                >
                  Add
                </button>
              </div>
              {input.customHolidays.length > 0 ? (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {input.customHolidays.map((h) => (
                    <li key={h}>
                      <button
                        type="button"
                        onClick={() => removeHoliday(h)}
                        className="rounded-full border border-border bg-white px-2.5 py-1 text-xs text-accent"
                      >
                        {h} ×
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
              {errors.customHolidays ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.customHolidays}
                </p>
              ) : null}
            </div>

            {input.calcMode === 'deadline' ? (
              <div>
                <p className={labelClass}>
                  Deadline adjustment
                  <InfoTooltip text="If the calculated date falls on a non-working day, optionally move to the next or previous business day." />
                </p>
                <select
                  className={`${selectClass} w-full`}
                  value={input.adjustment}
                  onChange={(e) =>
                    set({ adjustment: e.target.value as Adjustment })
                  }
                >
                  {(Object.keys(ADJUSTMENT_LABELS) as Adjustment[]).map(
                    (a) => (
                      <option key={a} value={a}>
                        {ADJUSTMENT_LABELS[a]}
                      </option>
                    )
                  )}
                </select>
              </div>
            ) : null}

            <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
              Legal deadline counting varies by jurisdiction, court, filing
              type, and method of service. These options are configurable
              conventions—not assumed laws.
            </p>
          </div>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-sm text-rose-600">{errors.form}</p>
      ) : null}
    </div>
  );
}
