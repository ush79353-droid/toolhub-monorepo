'use client';

import {
  WEEKDAYS,
  WEEKDAY_LABELS,
  convertDurationDisplay,
  type DurationUnit,
  type SleepDebtFieldErrors,
  type SleepDebtInput,
  type SleepDebtResult,
  type Weekday,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: SleepDebtInput;
  errors: SleepDebtFieldErrors;
  result: SleepDebtResult | null;
  onChange: (input: SleepDebtInput) => void;
}

function formatHours(h: number): string {
  const rounded = Math.round(h * 100) / 100;
  return `${rounded}`;
}

export function SleepDebtForm({ input, errors, result, onChange }: Props) {
  const setDay = (day: Weekday, value: string) => {
    onChange({ ...input, days: { ...input.days, [day]: value } });
  };

  const setDayUnit = (unit: DurationUnit) => {
    if (unit === input.dayUnit) return;
    const days = { ...input.days };
    for (const d of WEEKDAYS) {
      days[d] = convertDurationDisplay(days[d], input.dayUnit, unit);
    }
    onChange({ ...input, dayUnit: unit, days });
  };

  const setDesiredUnit = (unit: DurationUnit) => {
    if (unit === input.desiredUnit) return;
    onChange({
      ...input,
      desiredUnit: unit,
      desiredSleep: convertDurationDisplay(
        input.desiredSleep,
        input.desiredUnit,
        unit,
      ),
    });
  };

  return (
    <div className="space-y-5">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter nightly sleep Mon–Sun, set your desired sleep, and read weekly
        sleep debt (or surplus). Educational estimate only — not a clinical
        diagnosis.
      </p>

      <fieldset className="space-y-3">
        <legend className="text-[13px] font-semibold text-accent">
          How many hours did you sleep on…
        </legend>
        <div className="flex items-center justify-end gap-2">
          <span className="text-xs text-muted-foreground">Day unit</span>
          <select
            className={selectClass}
            value={input.dayUnit}
            onChange={(e) => setDayUnit(e.target.value as DurationUnit)}
            aria-label="Unit for daily sleep fields"
          >
            <option value="hours">hours</option>
            <option value="minutes">minutes</option>
          </select>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {WEEKDAYS.map((day) => (
            <div key={day}>
              <label className={labelClass} htmlFor={`sd-${day}`}>
                {WEEKDAY_LABELS[day]}
              </label>
              <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
                <input
                  id={`sd-${day}`}
                  className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
                  inputMode="decimal"
                  value={input.days[day]}
                  onChange={(e) => setDay(day, e.target.value)}
                  aria-invalid={Boolean(errors[day])}
                  autoComplete="off"
                />
                <span className="pr-3 text-xs text-muted-foreground">
                  {input.dayUnit === 'hours' ? 'h' : 'min'}
                </span>
              </div>
              {errors[day] ? (
                <p className="mt-1 text-xs text-rose-600">{errors[day]}</p>
              ) : null}
            </div>
          ))}
        </div>
      </fieldset>

      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Average sleep / day
        </p>
        <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
          {result?.hasWeeklyData
            ? `${formatHours(result.averageHoursPerDay)} h`
            : '—'}
        </p>
      </div>

      <div>
        <label className={labelClass} htmlFor="sd-desired">
          Desired sleep time
        </label>
        <div className="flex gap-2">
          <div className="relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
            <input
              id="sd-desired"
              className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
              inputMode="decimal"
              value={input.desiredSleep}
              onChange={(e) =>
                onChange({ ...input, desiredSleep: e.target.value })
              }
              aria-invalid={Boolean(errors.desiredSleep)}
              autoComplete="off"
            />
          </div>
          <select
            className={`${selectClass} w-[7.5rem] shrink-0`}
            value={input.desiredUnit}
            onChange={(e) => setDesiredUnit(e.target.value as DurationUnit)}
            aria-label="Desired sleep unit"
          >
            <option value="hours">hours</option>
            <option value="minutes">minutes</option>
          </select>
        </div>
        {errors.desiredSleep ? (
          <p className="mt-1 text-xs text-rose-600">{errors.desiredSleep}</p>
        ) : null}
      </div>

      <fieldset className="space-y-3 rounded-xl border border-border p-3 sm:p-4">
        <legend className="px-1 text-[13px] font-semibold text-accent">
          Calculate how many hours you slept
        </legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sd-bed">
              I went to bed at
            </label>
            <input
              id="sd-bed"
              className={inputClass}
              value={input.bedtime}
              placeholder="HH:MM"
              onChange={(e) => onChange({ ...input, bedtime: e.target.value })}
              aria-invalid={Boolean(errors.bedtime)}
              autoComplete="off"
            />
            {errors.bedtime ? (
              <p className="mt-1 text-xs text-rose-600">{errors.bedtime}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="sd-wake">
              I woke up at
            </label>
            <input
              id="sd-wake"
              className={inputClass}
              value={input.wakeTime}
              placeholder="HH:MM"
              onChange={(e) => onChange({ ...input, wakeTime: e.target.value })}
              aria-invalid={Boolean(errors.wakeTime)}
              autoComplete="off"
            />
            {errors.wakeTime ? (
              <p className="mt-1 text-xs text-rose-600">{errors.wakeTime}</p>
            ) : null}
          </div>
        </div>
        <div className="rounded-lg border border-border bg-muted/20 px-3 py-2">
          <p className="text-xs font-medium text-muted-foreground">
            I&apos;ve slept
          </p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums text-accent">
            {result?.helperHours != null
              ? `${formatHours(result.helperHours)} h`
              : '—'}
          </p>
        </div>
      </fieldset>

      {result?.hasWeeklyData ? (
        <div className="space-y-2">
          <div className="rounded-xl border border-border bg-muted/25 px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {result.isSurplus ? 'Sleep surplus' : 'Sleep debt'}
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
              {formatHours(Math.abs(result.sleepDebtHours))} h
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Weekly actual {formatHours(result.weeklyActualHours)} h · required{' '}
              {formatHours(result.weeklyRequiredHours)} h · signed debt{' '}
              {formatHours(result.sleepDebtHours)} h
            </p>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter at least one night&apos;s sleep to see weekly debt or surplus.
          Check out our content below for context.
        </p>
      )}
    </div>
  );
}
