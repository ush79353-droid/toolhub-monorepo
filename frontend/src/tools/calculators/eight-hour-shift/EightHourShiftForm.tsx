'use client';

import type { ReactNode } from 'react';
import {
  WEEKDAY_KEYS,
  type BreakType,
  type DurationUnit,
  type EightHourShiftFieldErrors,
  type EightHourShiftInput,
  type ShiftCalculationMode,
  type TimeFormat,
  type WeekdayKey,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: EightHourShiftInput;
  errors: EightHourShiftFieldErrors;
  onChange: (next: EightHourShiftInput) => void;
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

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const WEEKDAY_LABELS: Record<WeekdayKey, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export function EightHourShiftForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<EightHourShiftInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Find when a shift ends from start time, working duration, and breaks.
        An 8-hour paid shift with a 30-minute unpaid break spans 8h 30m on the
        clock. Not a labor-law advisor.
      </p>

      <Section
        title="Shift details"
        open={input.detailsOpen}
        onToggle={() => set({ detailsOpen: !input.detailsOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="sh-format">
            Time format
          </label>
          <select
            id="sh-format"
            className={inputClass}
            value={input.timeFormat}
            onChange={(e) =>
              set({ timeFormat: e.target.value as TimeFormat })
            }
          >
            <option value="12-hour">12-hour (AM/PM)</option>
            <option value="24-hour">24-hour</option>
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="sh-hour">
              Start hour
            </label>
            <input
              id="sh-hour"
              className={inputClass}
              inputMode="numeric"
              value={input.startHour}
              onChange={(e) => set({ startHour: e.target.value })}
            />
            <FieldError message={errors.startHour} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sh-min">
              Start minute
            </label>
            <input
              id="sh-min"
              className={inputClass}
              inputMode="numeric"
              value={input.startMinute}
              onChange={(e) => set({ startMinute: e.target.value })}
            />
            <FieldError message={errors.startMinute} />
          </div>
          {input.timeFormat === '12-hour' ? (
            <div>
              <label className={labelClass} htmlFor="sh-period">
                AM / PM
              </label>
              <select
                id="sh-period"
                className={inputClass}
                value={input.startPeriod}
                onChange={(e) =>
                  set({ startPeriod: e.target.value as 'AM' | 'PM' })
                }
              >
                <option value="AM">AM</option>
                <option value="PM">PM</option>
              </select>
            </div>
          ) : (
            <div>
              <label className={labelClass} htmlFor="sh-date">
                Start date (optional)
              </label>
              <input
                id="sh-date"
                type="date"
                className={inputClass}
                value={input.startDate}
                onChange={(e) => set({ startDate: e.target.value })}
              />
            </div>
          )}
        </div>

        {input.timeFormat === '12-hour' ? (
          <div>
            <label className={labelClass} htmlFor="sh-date-12">
              Start date (optional)
            </label>
            <input
              id="sh-date-12"
              type="date"
              className={inputClass}
              value={input.startDate}
              onChange={(e) => set({ startDate: e.target.value })}
            />
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="sh-dur">
              Shift duration
            </label>
            <input
              id="sh-dur"
              className={inputClass}
              inputMode="decimal"
              value={input.durationAmount}
              onChange={(e) => set({ durationAmount: e.target.value })}
            />
            <FieldError message={errors.durationAmount} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sh-dur-unit">
              Duration unit
            </label>
            <select
              id="sh-dur-unit"
              className={inputClass}
              value={input.durationUnit}
              onChange={(e) =>
                set({ durationUnit: e.target.value as DurationUnit })
              }
            >
              <option value="hours">Hours</option>
              <option value="minutes">Minutes</option>
            </select>
          </div>
          {input.durationUnit === 'hours' ? (
            <div>
              <label className={labelClass} htmlFor="sh-extra">
                Extra minutes
              </label>
              <input
                id="sh-extra"
                className={inputClass}
                inputMode="numeric"
                value={input.durationExtraMinutes}
                onChange={(e) =>
                  set({ durationExtraMinutes: e.target.value })
                }
              />
              <FieldError message={errors.durationExtraMinutes} />
            </div>
          ) : null}
        </div>
        <p className={hintClass}>Default is 8 hours; custom lengths are allowed.</p>
      </Section>

      <Section
        title="Calculation mode"
        open={input.modeOpen}
        onToggle={() => set({ modeOpen: !input.modeOpen })}
      >
        <fieldset>
          <legend className={labelClass}>What does “shift duration” mean?</legend>
          <div className="space-y-2 text-sm text-accent">
            <label className="flex items-start gap-2">
              <input
                type="radio"
                name="sh-mode"
                className="mt-1"
                checked={input.calculationMode === 'paid-working-hours'}
                onChange={() =>
                  set({
                    calculationMode:
                      'paid-working-hours' satisfies ShiftCalculationMode,
                  })
                }
              />
              <span>
                Paid working hours — end = start + paid work + unpaid breaks
              </span>
            </label>
            <label className="flex items-start gap-2">
              <input
                type="radio"
                name="sh-mode"
                className="mt-1"
                checked={input.calculationMode === 'total-elapsed-duration'}
                onChange={() =>
                  set({ calculationMode: 'total-elapsed-duration' })
                }
              />
              <span>
                Total elapsed duration — paid work = elapsed − unpaid breaks
              </span>
            </label>
          </div>
        </fieldset>
      </Section>

      <Section
        title="Breaks"
        open={input.breaksOpen}
        onToggle={() => set({ breaksOpen: !input.breaksOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.useMultipleBreaks}
            onChange={(e) => set({ useMultipleBreaks: e.target.checked })}
          />
          Configure multiple paid / unpaid breaks
        </label>

        {!input.useMultipleBreaks ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="sh-break">
                Total unpaid break
              </label>
              <input
                id="sh-break"
                className={inputClass}
                inputMode="decimal"
                value={input.simpleBreakAmount}
                onChange={(e) => set({ simpleBreakAmount: e.target.value })}
              />
              <FieldError message={errors.simpleBreakAmount} />
            </div>
            <div>
              <label className={labelClass} htmlFor="sh-break-unit">
                Break unit
              </label>
              <select
                id="sh-break-unit"
                className={inputClass}
                value={input.simpleBreakUnit}
                onChange={(e) =>
                  set({ simpleBreakUnit: e.target.value as DurationUnit })
                }
              >
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
              </select>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {input.breaks.map((b, i) => (
              <div
                key={b.id}
                className="grid gap-2 rounded-lg border border-border p-3 sm:grid-cols-3"
              >
                <div>
                  <label className={labelClass}>Break {i + 1} duration</label>
                  <input
                    className={inputClass}
                    value={b.duration}
                    onChange={(e) => {
                      const breaks = input.breaks.map((row) =>
                        row.id === b.id
                          ? { ...row, duration: e.target.value }
                          : row
                      );
                      set({ breaks });
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>Unit</label>
                  <select
                    className={inputClass}
                    value={b.unit}
                    onChange={(e) => {
                      const breaks = input.breaks.map((row) =>
                        row.id === b.id
                          ? {
                              ...row,
                              unit: e.target.value as DurationUnit,
                            }
                          : row
                      );
                      set({ breaks });
                    }}
                  >
                    <option value="minutes">Minutes</option>
                    <option value="hours">Hours</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Type</label>
                  <select
                    className={inputClass}
                    value={b.type}
                    onChange={(e) => {
                      const breaks = input.breaks.map((row) =>
                        row.id === b.id
                          ? { ...row, type: e.target.value as BreakType }
                          : row
                      );
                      set({ breaks });
                    }}
                  >
                    <option value="unpaid">Unpaid</option>
                    <option value="paid">Paid</option>
                  </select>
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="h-9 rounded-lg border border-border px-3 text-sm text-accent"
                onClick={() =>
                  set({
                    breaks: [
                      ...input.breaks,
                      {
                        id: `break-${Date.now()}`,
                        duration: '15',
                        unit: 'minutes',
                        type: 'unpaid',
                      },
                    ],
                  })
                }
              >
                Add break
              </button>
              {input.breaks.length > 1 ? (
                <button
                  type="button"
                  className="h-9 rounded-lg border border-border px-3 text-sm text-accent"
                  onClick={() =>
                    set({ breaks: input.breaks.slice(0, -1) })
                  }
                >
                  Remove last
                </button>
              ) : null}
            </div>
            <FieldError message={errors.breaks} />
            <p className={hintClass}>
              Only unpaid breaks extend the finish time in paid-hours mode.
              Paid breaks stay inside paid working time.
            </p>
          </div>
        )}
      </Section>

      <Section
        title="Weekly hours (optional)"
        open={input.weeklyOpen}
        onToggle={() => set({ weeklyOpen: !input.weeklyOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeWeekly}
            onChange={(e) => set({ includeWeekly: e.target.checked })}
          />
          Estimate weekly / monthly paid hours
        </label>
        {input.includeWeekly ? (
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="sh-workdays">
                Workdays per week (simple estimate)
              </label>
              <input
                id="sh-workdays"
                className={inputClass}
                inputMode="numeric"
                value={input.workdaysPerWeek}
                onChange={(e) => set({ workdaysPerWeek: e.target.value })}
              />
              <FieldError message={errors.workdaysPerWeek} />
              <p className={hintClass}>
                Multiplies today’s paid/elapsed figures. Open planner below to
                customize weekdays instead.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-accent">
                Weekday planner (optional)
              </p>
              {WEEKDAY_KEYS.map((key) => {
                const day = input.weekdays[key];
                return (
                  <div
                    key={key}
                    className="rounded-lg border border-border p-3"
                  >
                    <label className="flex items-center gap-2 text-sm text-accent">
                      <input
                        type="checkbox"
                        checked={day.enabled}
                        onChange={(e) =>
                          set({
                            weekdays: {
                              ...input.weekdays,
                              [key]: {
                                ...day,
                                enabled: e.target.checked,
                              },
                            },
                          })
                        }
                      />
                      {WEEKDAY_LABELS[key]}
                    </label>
                    {day.enabled ? (
                      <div className="mt-2 grid gap-2 sm:grid-cols-4">
                        <input
                          className={inputClass}
                          aria-label={`${key} start hour`}
                          placeholder="Hour"
                          value={day.startHour}
                          onChange={(e) =>
                            set({
                              weekdays: {
                                ...input.weekdays,
                                [key]: {
                                  ...day,
                                  startHour: e.target.value,
                                },
                              },
                            })
                          }
                        />
                        <input
                          className={inputClass}
                          aria-label={`${key} duration hours`}
                          placeholder="Work hours"
                          value={day.durationHours}
                          onChange={(e) =>
                            set({
                              weekdays: {
                                ...input.weekdays,
                                [key]: {
                                  ...day,
                                  durationHours: e.target.value,
                                },
                              },
                            })
                          }
                        />
                        <input
                          className={inputClass}
                          aria-label={`${key} unpaid break`}
                          placeholder="Unpaid break min"
                          value={day.unpaidBreakMinutes}
                          onChange={(e) =>
                            set({
                              weekdays: {
                                ...input.weekdays,
                                [key]: {
                                  ...day,
                                  unpaidBreakMinutes: e.target.value,
                                },
                              },
                            })
                          }
                        />
                        {input.timeFormat === '12-hour' ? (
                          <select
                            className={inputClass}
                            aria-label={`${key} AM/PM`}
                            value={day.startPeriod}
                            onChange={(e) =>
                              set({
                                weekdays: {
                                  ...input.weekdays,
                                  [key]: {
                                    ...day,
                                    startPeriod: e.target.value as
                                      | 'AM'
                                      | 'PM',
                                  },
                                },
                              })
                            }
                          >
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                          </select>
                        ) : (
                          <input
                            className={inputClass}
                            aria-label={`${key} start minute`}
                            placeholder="Minute"
                            value={day.startMinute}
                            onChange={(e) =>
                              set({
                                weekdays: {
                                  ...input.weekdays,
                                  [key]: {
                                    ...day,
                                    startMinute: e.target.value,
                                  },
                                },
                              })
                            }
                          />
                        )}
                      </div>
                    ) : null}
                  </div>
                );
              })}
              <FieldError message={errors.weekdays} />
            </div>
          </div>
        ) : null}
      </Section>

      {errors.form ? <FieldError message={errors.form} /> : null}
    </div>
  );
}
