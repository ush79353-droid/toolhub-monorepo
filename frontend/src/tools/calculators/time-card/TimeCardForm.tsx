'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  applySharedBreakToDays,
  copyDaySchedule,
  formatClockDisplay,
} from './calculation';
import {
  EXAMPLE_PRESETS,
  WEEKDAY_LABEL,
  WORK_DAYS,
  createDefaultShift,
  type BreakMode,
  type ClockFormat,
  type OvertimeMode,
  type PayPeriod,
  type TimeCardFieldErrors,
  type TimeCardInput,
  type WorkDay,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: TimeCardInput;
  errors: TimeCardFieldErrors;
  onChange: (next: TimeCardInput) => void;
}

export function TimeCardForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<TimeCardInput>) =>
    onChange({ ...input, ...patch });

  const updateDay = (day: WorkDay, patch: Partial<(typeof input.days)[0]>) => {
    set({
      days: input.days.map((d) => (d.day === day ? { ...d, ...patch } : d)),
    });
  };

  const updateShift = (
    day: WorkDay,
    shiftId: string,
    patch: Partial<(typeof input.days)[0]['shifts'][0]>
  ) => {
    set({
      days: input.days.map((d) =>
        d.day !== day
          ? d
          : {
              ...d,
              shifts: d.shifts.map((s) =>
                s.id === shiftId ? { ...s, ...patch } : s
              ),
            }
      ),
    });
  };

  const visibleDays = input.days.filter((d) => {
    if (d.day === 'saturday' || d.day === 'sunday') {
      return input.workingWeekends || d.enabled;
    }
    return true;
  });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Minute-based timesheet estimates. Overtime rules are configurable
        examples—not legal payroll advice for any jurisdiction.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
            onClick={() => {
              if (ex.id === 'ex1') {
                onChange({
                  ...input,
                  ...EXAMPLE_PRESETS[0].patch,
                  days: WORK_DAYS.map((day) => ({
                    day,
                    enabled: day !== 'saturday' && day !== 'sunday',
                    shifts: [createDefaultShift('60')],
                  })),
                  sharedBreakMinutes: '60',
                  breakMode: 'same',
                  workingWeekends: false,
                });
                return;
              }
              onChange({ ...input, ...ex.patch });
            }}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Working weekends?</p>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              [false, 'No'],
              [true, 'Yes'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={label}
              type="button"
              className={`h-11 rounded-lg border text-sm font-medium ${
                input.workingWeekends === value
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-white text-accent hover:bg-muted/20'
              }`}
              onClick={() => {
                const nextDays = input.days.map((d) => {
                  if (d.day !== 'saturday' && d.day !== 'sunday') return d;
                  if (value) {
                    return { ...d, enabled: true };
                  }
                  return { ...d, enabled: false };
                });
                set({ workingWeekends: value, days: nextDays });
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <p className={hintClass}>
          Turning weekends off hides Saturday/Sunday from totals but keeps
          entered times for later.
        </p>
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Break habits</p>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              ['same', 'Same length each day'],
              ['varies', 'Varies throughout the week'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`h-11 rounded-lg border px-2 text-xs font-medium sm:text-sm ${
                input.breakMode === value
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-white text-accent hover:bg-muted/20'
              }`}
              onClick={() => {
                if (value === 'same') {
                  set({
                    breakMode: value as BreakMode,
                    days: applySharedBreakToDays(
                      input.days,
                      input.sharedBreakMinutes || '0'
                    ),
                  });
                } else {
                  set({ breakMode: value as BreakMode });
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>
        {input.breakMode === 'same' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="shared-break">
              Daily unpaid break (minutes)
            </label>
            <input
              id="shared-break"
              type="number"
              min={0}
              step={1}
              className={inputClass}
              value={input.sharedBreakMinutes}
              onChange={(e) => {
                const v = e.target.value;
                set({
                  sharedBreakMinutes: v,
                  days: applySharedBreakToDays(input.days, v || '0'),
                });
              }}
            />
            {errors.sharedBreakMinutes ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.sharedBreakMinutes}
              </p>
            ) : (
              <p className={hintClass}>
                Deducted from each enabled day&apos;s first shift only.
              </p>
            )}
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className={labelClass + ' mb-0'}>Clock format</p>
          <div className="flex gap-2">
            {(
              [
                ['12h', '12-hour'],
                ['24h', '24-hour'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`h-9 rounded-lg border px-3 text-xs font-medium ${
                  input.clockFormat === value
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-white text-accent'
                }`}
                onClick={() => set({ clockFormat: value as ClockFormat })}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="h-9 rounded-lg border border-border bg-white px-3 text-xs text-accent hover:bg-muted/20"
            onClick={() =>
              set({ days: copyDaySchedule(input.days, 'monday') })
            }
          >
            Copy Monday to other days
          </button>
          <button
            type="button"
            className={`h-9 rounded-lg border px-3 text-xs ${
              input.showMultipleShifts
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border bg-white text-accent'
            }`}
            onClick={() =>
              set({ showMultipleShifts: !input.showMultipleShifts })
            }
          >
            {input.showMultipleShifts
              ? 'Hide multiple shifts'
              : 'Advanced: multiple shifts'}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <p className={labelClass}>Daily time cards</p>
        {visibleDays.map((card) => {
          const dayError = errors.days?.[card.day];
          return (
            <div key={card.day} className={sectionClass}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-accent">
                  <input
                    type="checkbox"
                    checked={card.enabled}
                    onChange={(e) =>
                      updateDay(card.day, { enabled: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-border"
                  />
                  {WEEKDAY_LABEL[card.day]}
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="text-xs text-muted-foreground underline"
                    onClick={() =>
                      updateDay(card.day, {
                        shifts: [createDefaultShift(input.sharedBreakMinutes || '0')],
                      })
                    }
                  >
                    Reset day
                  </button>
                  <button
                    type="button"
                    className="text-xs text-muted-foreground underline"
                    onClick={() =>
                      updateDay(card.day, {
                        shifts: [
                          {
                            id: `s-${Math.random().toString(36).slice(2, 9)}`,
                            startTime: '',
                            endTime: '',
                            endsNextDay: false,
                            unpaidBreakMinutes:
                              input.breakMode === 'same'
                                ? input.sharedBreakMinutes
                                : '',
                          },
                        ],
                      })
                    }
                  >
                    Clear day
                  </button>
                </div>
              </div>

              {card.enabled
                ? card.shifts.map((shift, index) => (
                    <div
                      key={shift.id}
                      className={`space-y-2 ${index > 0 ? 'mt-3 border-t border-border pt-3' : ''}`}
                    >
                      {input.showMultipleShifts ? (
                        <p className="text-xs font-medium text-muted-foreground">
                          Shift {index + 1}
                        </p>
                      ) : null}
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div>
                          <label
                            className={labelClass}
                            htmlFor={`${card.day}-start-${shift.id}`}
                          >
                            Start time
                          </label>
                          <input
                            id={`${card.day}-start-${shift.id}`}
                            type="time"
                            className={inputClass}
                            value={shift.startTime}
                            onChange={(e) =>
                              updateShift(card.day, shift.id, {
                                startTime: e.target.value,
                              })
                            }
                          />
                          {shift.startTime ? (
                            <p className={hintClass}>
                              {formatClockDisplay(
                                shift.startTime,
                                input.clockFormat
                              )}
                            </p>
                          ) : null}
                        </div>
                        <div>
                          <label
                            className={labelClass}
                            htmlFor={`${card.day}-end-${shift.id}`}
                          >
                            End time
                          </label>
                          <input
                            id={`${card.day}-end-${shift.id}`}
                            type="time"
                            className={inputClass}
                            value={shift.endTime}
                            onChange={(e) =>
                              updateShift(card.day, shift.id, {
                                endTime: e.target.value,
                              })
                            }
                          />
                          {shift.endTime ? (
                            <p className={hintClass}>
                              {formatClockDisplay(
                                shift.endTime,
                                input.clockFormat
                              )}
                            </p>
                          ) : null}
                        </div>
                      </div>
                      <label className="flex items-center gap-2 text-xs text-accent">
                        <input
                          type="checkbox"
                          checked={shift.endsNextDay}
                          onChange={(e) =>
                            updateShift(card.day, shift.id, {
                              endsNextDay: e.target.checked,
                            })
                          }
                          className="h-4 w-4 rounded border-border"
                        />
                        Ends next day (overnight / 24h same-clock)
                      </label>
                      {input.breakMode === 'varies' ||
                      (input.showMultipleShifts && index > 0) ? (
                        <div>
                          <label
                            className={labelClass}
                            htmlFor={`${card.day}-break-${shift.id}`}
                          >
                            Unpaid break (minutes)
                          </label>
                          <input
                            id={`${card.day}-break-${shift.id}`}
                            type="number"
                            min={0}
                            className={inputClass}
                            value={shift.unpaidBreakMinutes}
                            onChange={(e) =>
                              updateShift(card.day, shift.id, {
                                unpaidBreakMinutes: e.target.value,
                              })
                            }
                          />
                        </div>
                      ) : null}
                      {input.showMultipleShifts && card.shifts.length > 1 ? (
                        <button
                          type="button"
                          className="text-xs text-destructive underline"
                          onClick={() =>
                            updateDay(card.day, {
                              shifts: card.shifts.filter(
                                (s) => s.id !== shift.id
                              ),
                            })
                          }
                        >
                          Remove shift
                        </button>
                      ) : null}
                    </div>
                  ))
                : (
                  <p className={hintClass}>Day disabled—excluded from totals.</p>
                )}

              {card.enabled && input.showMultipleShifts ? (
                <button
                  type="button"
                  className="mt-2 h-9 rounded-lg border border-border bg-white px-3 text-xs text-accent hover:bg-muted/20"
                  onClick={() =>
                    updateDay(card.day, {
                      shifts: [
                        ...card.shifts,
                        {
                          id: `s-${Math.random().toString(36).slice(2, 9)}`,
                          startTime: '13:00',
                          endTime: '17:00',
                          endsNextDay: false,
                          unpaidBreakMinutes: '0',
                        },
                      ],
                    })
                  }
                >
                  Add shift
                </button>
              ) : null}

              {dayError ? (
                <p className="mt-2 text-xs text-destructive">{dayError}</p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ payOpen: !input.payOpen })}
          aria-expanded={input.payOpen}
        >
          Pay &amp; overtime details
          <span className="text-xs font-normal text-muted-foreground">
            {input.payOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.payOpen ? (
          <div className="mt-3 space-y-3">
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.payEnabled}
                onChange={(e) => set({ payEnabled: e.target.checked })}
                className="h-4 w-4 rounded border-border"
              />
              Estimate gross pay
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="hourly-rate">
                  Hourly rate
                </label>
                <input
                  id="hourly-rate"
                  type="number"
                  min={0}
                  step="0.01"
                  className={inputClass}
                  value={input.hourlyRate}
                  onChange={(e) => set({ hourlyRate: e.target.value })}
                  disabled={!input.payEnabled}
                />
                {errors.hourlyRate ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.hourlyRate}
                  </p>
                ) : null}
              </div>
              <div>
                <p className={labelClass}>Currency</p>
                <CurrencySelect
                  value={input.currency}
                  onChange={(currency: SupportedCurrency) =>
                    set({ currency })
                  }
                />
                <p className={hintClass}>
                  Labels the amount only—no exchange-rate conversion.
                </p>
              </div>
            </div>

            <div>
              <p className={labelClass}>Pay period</p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['weekly', 'Weekly'],
                    ['biweekly', 'Biweekly (2× week)'],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    disabled={!input.payEnabled}
                    className={`h-11 rounded-lg border text-xs font-medium sm:text-sm ${
                      input.payPeriod === value
                        ? 'border-accent bg-accent text-white'
                        : 'border-border bg-white text-accent'
                    }`}
                    onClick={() => set({ payPeriod: value as PayPeriod })}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className={hintClass}>
                Biweekly applies the same week twice with overtime figured per
                week, then summed.
              </p>
            </div>

            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.overtimeEnabled}
                onChange={(e) => set({ overtimeEnabled: e.target.checked })}
                disabled={!input.payEnabled}
                className="h-4 w-4 rounded border-border"
              />
              Apply overtime rules
            </label>

            {input.payEnabled && input.overtimeEnabled ? (
              <>
                <div>
                  <p className={labelClass}>Overtime mode</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        ['weekly', 'Weekly'],
                        ['daily', 'Daily'],
                        ['combined', 'Both'],
                      ] as const
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        className={`h-11 rounded-lg border text-xs font-medium ${
                          input.overtimeMode === value
                            ? 'border-accent bg-accent text-white'
                            : 'border-border bg-white text-accent'
                        }`}
                        onClick={() =>
                          set({ overtimeMode: value as OvertimeMode })
                        }
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="ot-weekly">
                      Weekly OT threshold (hours)
                    </label>
                    <input
                      id="ot-weekly"
                      type="number"
                      min={0}
                      step="0.25"
                      className={inputClass}
                      value={input.weeklyThresholdHours}
                      onChange={(e) =>
                        set({ weeklyThresholdHours: e.target.value })
                      }
                    />
                    {errors.weeklyThresholdHours ? (
                      <p className="mt-1 text-xs text-destructive">
                        {errors.weeklyThresholdHours}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="ot-mult">
                      OT multiplier
                    </label>
                    <input
                      id="ot-mult"
                      type="number"
                      min={0}
                      step="0.1"
                      className={inputClass}
                      value={input.overtimeMultiplier}
                      onChange={(e) =>
                        set({ overtimeMultiplier: e.target.value })
                      }
                    />
                    {errors.overtimeMultiplier ? (
                      <p className="mt-1 text-xs text-destructive">
                        {errors.overtimeMultiplier}
                      </p>
                    ) : (
                      <p className={hintClass}>1.5 = time-and-a-half</p>
                    )}
                  </div>
                </div>
                {(input.overtimeMode === 'daily' ||
                  input.overtimeMode === 'combined') && (
                  <div>
                    <label className={labelClass} htmlFor="ot-daily">
                      Daily OT threshold (hours)
                    </label>
                    <input
                      id="ot-daily"
                      type="number"
                      min={0}
                      step="0.25"
                      className={inputClass}
                      value={input.dailyThresholdHours}
                      onChange={(e) =>
                        set({ dailyThresholdHours: e.target.value })
                      }
                    />
                    {errors.dailyThresholdHours ? (
                      <p className="mt-1 text-xs text-destructive">
                        {errors.dailyThresholdHours}
                      </p>
                    ) : null}
                  </div>
                )}
                <label className="flex items-center gap-2 text-sm text-accent">
                  <input
                    type="checkbox"
                    checked={input.doubleTimeEnabled}
                    onChange={(e) =>
                      set({ doubleTimeEnabled: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-border"
                  />
                  Enable double-time threshold
                </label>
                {input.doubleTimeEnabled ? (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div>
                      <label className={labelClass} htmlFor="dt-th">
                        Double-time after (hours)
                      </label>
                      <input
                        id="dt-th"
                        type="number"
                        min={0}
                        className={inputClass}
                        value={input.doubleTimeThresholdHours}
                        onChange={(e) =>
                          set({ doubleTimeThresholdHours: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="dt-mult">
                        Double-time multiplier
                      </label>
                      <input
                        id="dt-mult"
                        type="number"
                        min={0}
                        step="0.1"
                        className={inputClass}
                        value={input.doubleTimeMultiplier}
                        onChange={(e) =>
                          set({ doubleTimeMultiplier: e.target.value })
                        }
                      />
                    </div>
                  </div>
                ) : null}
              </>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Time conversion helper</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="conv-min">
              Minutes → decimal hours
            </label>
            <input
              id="conv-min"
              type="number"
              className={inputClass}
              value={input.convertMinutes}
              onChange={(e) => set({ convertMinutes: e.target.value })}
              placeholder="e.g. 450"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="conv-dec">
              Decimal hours → minutes
            </label>
            <input
              id="conv-dec"
              type="number"
              step="0.01"
              className={inputClass}
              value={input.convertDecimalHours}
              onChange={(e) => set({ convertDecimalHours: e.target.value })}
              placeholder="e.g. 7.5"
            />
          </div>
        </div>
        <p className={hintClass}>
          Note: 7:30 means 7 hours 30 minutes; 7.30 decimal hours means 7 hours
          18 minutes.
        </p>
      </div>
    </div>
  );
}
