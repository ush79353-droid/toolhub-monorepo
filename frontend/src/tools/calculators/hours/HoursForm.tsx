'use client';

import {
  CONVERT_UNITS,
  MODE_OPTIONS,
  WEEKDAY_KEYS,
  WEEKDAY_LABELS,
  type ConvertUnit,
  type HoursFieldErrors,
  type HoursInput,
  type HoursMode,
  type WeekdayKey,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/15 px-3 py-3 space-y-3';

interface Props {
  input: HoursInput;
  errors: HoursFieldErrors;
  onChange: (next: HoursInput) => void;
  timerElapsedLabel: string;
  timerRunning: boolean;
  onTimerStart: () => void;
  onTimerPause: () => void;
  onTimerReset: () => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HoursForm({
  input,
  errors,
  onChange,
  timerElapsedLabel,
  timerRunning,
  onTimerStart,
  onTimerPause,
  onTimerReset,
}: Props) {
  const set = (patch: Partial<HoursInput>) => onChange({ ...input, ...patch });

  const setDay = (day: WeekdayKey, patch: Partial<(typeof input.week)[WeekdayKey]>) => {
    set({
      week: {
        ...input.week,
        [day]: { ...input.week[day], ...patch },
      },
    });
  };

  return (
    <div className="space-y-4">
      <fieldset className="space-y-2">
        <legend className={`${labelClass} mb-2`}>I want to…</legend>
        {MODE_OPTIONS.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              className="size-4 border-border"
              name="hours-mode"
              value={opt.value}
              checked={input.mode === opt.value}
              onChange={() => set({ mode: opt.value as HoursMode })}
            />
            {opt.label}
          </label>
        ))}
      </fieldset>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {input.mode === 'add' ? (
        <div className={sectionClass}>
          <div>
            <label className={labelClass} htmlFor="hr-add-start">
              Start time
            </label>
            <input
              id="hr-add-start"
              type="time"
              className={inputClass}
              value={input.addStart}
              onChange={(e) => set({ addStart: e.target.value })}
            />
            <FieldError message={errors.addStart} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="hr-add-h">
                Hours
              </label>
              <input
                id="hr-add-h"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.addHours}
                onChange={(e) => set({ addHours: e.target.value })}
              />
              <FieldError message={errors.addHours} />
            </div>
            <div>
              <label className={labelClass} htmlFor="hr-add-m">
                Minutes
              </label>
              <input
                id="hr-add-m"
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={input.addMinutes}
                onChange={(e) => set({ addMinutes: e.target.value })}
              />
              <FieldError message={errors.addMinutes} />
            </div>
          </div>
        </div>
      ) : null}

      {input.mode === 'convert' ? (
        <div className={sectionClass}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="hr-from">
                From
              </label>
              <select
                id="hr-from"
                className={inputClass}
                value={input.convertFrom}
                onChange={(e) =>
                  set({ convertFrom: e.target.value as ConvertUnit })
                }
              >
                {CONVERT_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="hr-to">
                To
              </label>
              <select
                id="hr-to"
                className={inputClass}
                value={input.convertTo}
                onChange={(e) =>
                  set({ convertTo: e.target.value as ConvertUnit })
                }
              >
                {CONVERT_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {input.convertFrom === 'hours-minutes' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="hr-ch">
                  Hours
                </label>
                <input
                  id="hr-ch"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.convertHoursPart}
                  onChange={(e) =>
                    set({ convertHoursPart: e.target.value })
                  }
                />
                <FieldError message={errors.convertHoursPart} />
              </div>
              <div>
                <label className={labelClass} htmlFor="hr-cm">
                  Minutes
                </label>
                <input
                  id="hr-cm"
                  type="text"
                  inputMode="numeric"
                  className={inputClass}
                  value={input.convertMinutesPart}
                  onChange={(e) =>
                    set({ convertMinutesPart: e.target.value })
                  }
                />
                <FieldError message={errors.convertMinutesPart} />
              </div>
            </div>
          ) : (
            <div>
              <label className={labelClass} htmlFor="hr-amt">
                Amount
              </label>
              <input
                id="hr-amt"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.convertAmount}
                onChange={(e) => set({ convertAmount: e.target.value })}
              />
              <FieldError message={errors.convertAmount} />
            </div>
          )}
        </div>
      ) : null}

      {input.mode === 'between' ? (
        <div className={sectionClass}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Duration calculator
          </p>
          <div>
            <label className={labelClass} htmlFor="hr-b-start">
              Start time
            </label>
            <input
              id="hr-b-start"
              type="time"
              className={inputClass}
              value={input.betweenStart}
              onChange={(e) => set({ betweenStart: e.target.value })}
            />
            <FieldError message={errors.betweenStart} />
          </div>
          <div>
            <label className={labelClass} htmlFor="hr-b-end">
              End time
            </label>
            <input
              id="hr-b-end"
              type="time"
              className={inputClass}
              value={input.betweenEnd}
              onChange={(e) => set({ betweenEnd: e.target.value })}
            />
            <FieldError message={errors.betweenEnd} />
          </div>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="size-4 rounded border-border"
              checked={input.betweenOvernight}
              onChange={(e) =>
                set({ betweenOvernight: e.target.checked })
              }
            />
            Allow overnight (end before start → next day)
          </label>
        </div>
      ) : null}

      {input.mode === 'weekly' ? (
        <div className="space-y-3">
          <FieldError message={errors.week} />
          {WEEKDAY_KEYS.map((day) => {
            const sch = input.week[day];
            return (
              <div key={day} className={sectionClass}>
                <label className="flex items-center gap-2 text-sm font-medium text-accent">
                  <input
                    type="checkbox"
                    className="size-4 rounded border-border"
                    checked={sch.enabled}
                    onChange={(e) =>
                      setDay(day, { enabled: e.target.checked })
                    }
                  />
                  {WEEKDAY_LABELS[day]}
                </label>
                {sch.enabled ? (
                  <div className="grid gap-2 sm:grid-cols-3">
                    <div>
                      <label className={labelClass} htmlFor={`hr-${day}-s`}>
                        Start
                      </label>
                      <input
                        id={`hr-${day}-s`}
                        type="time"
                        className={inputClass}
                        value={sch.startTime}
                        onChange={(e) =>
                          setDay(day, { startTime: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor={`hr-${day}-e`}>
                        End
                      </label>
                      <input
                        id={`hr-${day}-e`}
                        type="time"
                        className={inputClass}
                        value={sch.endTime}
                        onChange={(e) =>
                          setDay(day, { endTime: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor={`hr-${day}-b`}>
                        Break (min)
                      </label>
                      <input
                        id={`hr-${day}-b`}
                        type="text"
                        inputMode="numeric"
                        className={inputClass}
                        value={sch.breakMinutes}
                        onChange={(e) =>
                          setDay(day, { breakMinutes: e.target.value })
                        }
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}

      {input.mode === 'timer' ? (
        <div className={sectionClass}>
          <p className="text-sm text-muted-foreground">
            Elapsed:{' '}
            <span className="font-semibold tabular-nums text-accent">
              {timerElapsedLabel}
            </span>
            {timerRunning ? ' (running)' : ' (stopped)'}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="h-11 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
              onClick={onTimerStart}
              disabled={timerRunning}
            >
              {timerRunning ? 'Running' : 'Start / Resume'}
            </button>
            <button
              type="button"
              className="h-11 rounded-lg border border-border px-4 text-sm"
              onClick={onTimerPause}
              disabled={!timerRunning}
            >
              Pause
            </button>
            <button
              type="button"
              className="h-11 rounded-lg border border-border px-4 text-sm"
              onClick={onTimerReset}
            >
              Reset
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
