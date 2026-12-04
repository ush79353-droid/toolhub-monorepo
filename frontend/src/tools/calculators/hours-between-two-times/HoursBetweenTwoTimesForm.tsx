'use client';

import { convertInputFormat } from './calculation';
import type {
  AmPm,
  ClockFormat,
  HoursBetweenTwoTimesFieldErrors,
  HoursBetweenTwoTimesInput,
  HoursBetweenTwoTimesResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 pr-12 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 pr-12 text-sm font-medium tabular-nums text-accent outline-none';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function HmsRow({
  idPrefix,
  hours,
  minutes,
  seconds,
  period,
  is12,
  onHours,
  onMinutes,
  onSeconds,
  onPeriod,
  hoursErr,
  minutesErr,
  secondsErr,
  readOnly = false,
}: {
  idPrefix: string;
  hours: string;
  minutes: string;
  seconds: string;
  period: AmPm;
  is12: boolean;
  onHours?: (v: string) => void;
  onMinutes?: (v: string) => void;
  onSeconds?: (v: string) => void;
  onPeriod?: (p: AmPm) => void;
  hoursErr?: string;
  minutesErr?: string;
  secondsErr?: string;
  readOnly?: boolean;
}) {
  const cls = readOnly ? outputClass : inputClass;
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <div className="grid min-w-0 flex-1 grid-cols-3 gap-2">
        {(
          [
            ['h', 'Hours', hours, onHours, hoursErr, 'hrs'],
            ['m', 'Minutes', minutes, onMinutes, minutesErr, 'min'],
            ['s', 'Seconds', seconds, onSeconds, secondsErr, 'sec'],
          ] as const
        ).map(([key, label, value, onChange, err, unit]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`${idPrefix}-${key}`}>
              {label}
            </label>
            <div className="relative">
              <input
                id={`${idPrefix}-${key}`}
                type="text"
                inputMode="numeric"
                className={cls}
                value={value}
                placeholder={unit}
                readOnly={readOnly}
                tabIndex={readOnly ? 0 : undefined}
                onChange={
                  onChange ? (e) => onChange(e.target.value) : undefined
                }
                aria-invalid={Boolean(err)}
              />
              <span className={suffixClass}>{unit}</span>
            </div>
            <FieldError message={err} />
          </div>
        ))}
      </div>
      {is12 && !readOnly && onPeriod ? (
        <div className="sm:pt-7">
          <label className="sr-only" htmlFor={`${idPrefix}-period`}>
            AM or PM
          </label>
          <select
            id={`${idPrefix}-period`}
            className={selectClass}
            value={period}
            onChange={(e) => onPeriod(e.target.value as AmPm)}
            aria-label={`${idPrefix} AM or PM`}
          >
            <option value="AM">AM</option>
            <option value="PM">PM</option>
          </select>
        </div>
      ) : null}
    </div>
  );
}

interface Props {
  input: HoursBetweenTwoTimesInput;
  errors: HoursBetweenTwoTimesFieldErrors;
  result: HoursBetweenTwoTimesResult | null;
  onChange: (next: HoursBetweenTwoTimesInput) => void;
}

export function HoursBetweenTwoTimesForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<HoursBetweenTwoTimesInput>) =>
    onChange({ ...input, ...patch });

  const is12 = input.format === '12-hour';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter start and end clock times. If end is earlier than start, the
        duration wraps overnight (+24 hours). Identical times = 0.
      </p>

      <fieldset>
        <legend className={labelClass}>Clock format</legend>
        <div className="flex gap-4" role="radiogroup" aria-label="Clock format">
          {(
            [
              { value: '12-hour' as ClockFormat, label: '12-hour' },
              { value: '24-hour' as ClockFormat, label: '24-hour' },
            ] as const
          ).map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="hbtt-format"
                className="h-4 w-4 border-border text-primary focus:ring-ring"
                checked={input.format === opt.value}
                onChange={() =>
                  onChange(convertInputFormat(input, opt.value))
                }
              />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <p className={labelClass}>Start time</p>
        <HmsRow
          idPrefix="hbtt-start"
          hours={input.startHour}
          minutes={input.startMinute}
          seconds={input.startSecond}
          period={input.startPeriod}
          is12={is12}
          onHours={(v) => set({ startHour: v })}
          onMinutes={(v) => set({ startMinute: v })}
          onSeconds={(v) => set({ startSecond: v })}
          onPeriod={(p) => set({ startPeriod: p })}
          hoursErr={errors.startHour}
          minutesErr={errors.startMinute}
          secondsErr={errors.startSecond}
        />
      </div>

      <div>
        <p className={labelClass}>End time</p>
        <HmsRow
          idPrefix="hbtt-end"
          hours={input.endHour}
          minutes={input.endMinute}
          seconds={input.endSecond}
          period={input.endPeriod}
          is12={is12}
          onHours={(v) => set({ endHour: v })}
          onMinutes={(v) => set({ endMinute: v })}
          onSeconds={(v) => set({ endSecond: v })}
          onPeriod={(p) => set({ endPeriod: p })}
          hoursErr={errors.endHour}
          minutesErr={errors.endMinute}
          secondsErr={errors.endSecond}
        />
      </div>

      <div aria-live="polite" aria-atomic="true">
        <p className={labelClass}>Duration</p>
        <HmsRow
          idPrefix="hbtt-dur"
          hours={result ? String(result.hours) : ''}
          minutes={result ? String(result.minutes) : ''}
          seconds={result ? String(result.seconds) : ''}
          period="AM"
          is12={false}
          readOnly
        />
        {result ? (
          <p className="mt-2 text-xs text-muted-foreground">
            {result.durationLabel}
            {result.overnight ? ' · overnight wrap' : ''} · {result.startLabel}{' '}
            → {result.endLabel}
          </p>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid start and end times to see the duration.
          </p>
        )}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
