'use client';

import type {
  AmPm,
  ClockFormat,
  DurationResult,
  TimeDurationFieldErrors,
  TimeDurationInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: TimeDurationInput;
  errors: TimeDurationFieldErrors;
  elapsed: DurationResult | null;
  clock: DurationResult | null;
  onChange: (next: TimeDurationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function HmsFields({
  title,
  hKey,
  mKey,
  sKey,
  h,
  m,
  s,
  errors,
  onH,
  onM,
  onS,
}: {
  title: string;
  hKey: string;
  mKey: string;
  sKey: string;
  h: string;
  m: string;
  s: string;
  errors: TimeDurationFieldErrors;
  onH: (v: string) => void;
  onM: (v: string) => void;
  onS: (v: string) => void;
}) {
  return (
    <div className={sectionClass}>
      <p className="mb-3 text-sm font-semibold text-accent">{title}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {(
          [
            ['Hours', 'hrs', hKey, h, onH],
            ['Minutes', 'min', mKey, m, onM],
            ['Seconds', 'sec', sKey, s, onS],
          ] as const
        ).map(([label, suf, id, val, onChange]) => (
          <div key={id}>
            <label className={labelClass} htmlFor={`tdur-${id}`}>
              {label}
            </label>
            <div className="relative">
              <input
                id={`tdur-${id}`}
                type="text"
                inputMode="numeric"
                className={`${inputClass} pr-12`}
                value={val}
                placeholder="0"
                onChange={(e) => onChange(e.target.value)}
                aria-invalid={Boolean(errors[id])}
              />
              <span className={suffixClass}>{suf}</span>
            </div>
            <FieldError message={errors[id]} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DurationOut({
  title,
  result,
}: {
  title: string;
  result: DurationResult | null;
}) {
  const sign = result?.isNegative ? '−' : '';
  return (
    <div className={sectionClass} aria-live="polite">
      <p className="mb-3 text-sm font-semibold text-accent">{title}</p>
      {result ? (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {(
              [
                ['Hours', result.hours, true],
                ['Minutes', result.minutes, false],
                ['Seconds', result.seconds, false],
              ] as const
            ).map(([label, value, showSign]) => (
              <div
                key={label}
                className="rounded-xl border border-border bg-white px-3 py-3 text-center"
              >
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  {label}
                </p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-accent">
                  {showSign ? sign : ''}
                  {String(value).padStart(2, '0')}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{result.readable}</p>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Enter valid start and end times to see the duration.
        </p>
      )}
    </div>
  );
}

function ClockHms({
  title,
  prefix,
  h,
  m,
  s,
  period,
  format,
  errors,
  onH,
  onM,
  onS,
  onPeriod,
}: {
  title: string;
  prefix: string;
  h: string;
  m: string;
  s: string;
  period: AmPm;
  format: ClockFormat;
  errors: TimeDurationFieldErrors;
  onH: (v: string) => void;
  onM: (v: string) => void;
  onS: (v: string) => void;
  onPeriod: (v: AmPm) => void;
}) {
  return (
    <div className={sectionClass}>
      <p className="mb-3 text-sm font-semibold text-accent">{title}</p>
      <div
        className={`grid grid-cols-1 gap-3 ${
          format === '12-hour' ? 'sm:grid-cols-4' : 'sm:grid-cols-3'
        }`}
      >
        <div>
          <label className={labelClass} htmlFor={`tdur-${prefix}H`}>
            Hour
          </label>
          <div className="relative">
            <input
              id={`tdur-${prefix}H`}
              type="text"
              inputMode="numeric"
              className={`${inputClass} pr-12`}
              value={h}
              placeholder={format === '12-hour' ? '8' : '08'}
              onChange={(e) => onH(e.target.value)}
              aria-invalid={Boolean(errors[`${prefix}H`])}
            />
            <span className={suffixClass}>hr</span>
          </div>
          <FieldError message={errors[`${prefix}H`]} />
        </div>
        {format === '12-hour' ? (
          <div>
            <label className={labelClass} htmlFor={`tdur-${prefix}P`}>
              AM/PM
            </label>
            <select
              id={`tdur-${prefix}P`}
              className={inputClass}
              value={period}
              onChange={(e) => onPeriod(e.target.value as AmPm)}
            >
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
        ) : null}
        <div>
          <label className={labelClass} htmlFor={`tdur-${prefix}M`}>
            Minute
          </label>
          <div className="relative">
            <input
              id={`tdur-${prefix}M`}
              type="text"
              inputMode="numeric"
              className={`${inputClass} pr-12`}
              value={m}
              placeholder="0"
              onChange={(e) => onM(e.target.value)}
              aria-invalid={Boolean(errors[`${prefix}M`])}
            />
            <span className={suffixClass}>min</span>
          </div>
          <FieldError message={errors[`${prefix}M`]} />
        </div>
        <div>
          <label className={labelClass} htmlFor={`tdur-${prefix}S`}>
            Second
          </label>
          <div className="relative">
            <input
              id={`tdur-${prefix}S`}
              type="text"
              inputMode="numeric"
              className={`${inputClass} pr-12`}
              value={s}
              placeholder="0"
              onChange={(e) => onS(e.target.value)}
              aria-invalid={Boolean(errors[`${prefix}S`])}
            />
            <span className={suffixClass}>sec</span>
          </div>
          <FieldError message={errors[`${prefix}S`]} />
        </div>
      </div>
    </div>
  );
}

export function TimeDurationForm({
  input,
  errors,
  elapsed,
  clock,
  onChange,
}: Props) {
  const set = (patch: Partial<TimeDurationInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-5">
      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Elapsed time duration calculator
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Enter start and end as hours/minutes/seconds counters (hours may
            exceed 23). Result is elapsed duration Te−Ts.
          </p>
        </div>
        {errors.elapsedForm ? (
          <FieldError message={errors.elapsedForm} />
        ) : null}
        <HmsFields
          title="Start Time"
          hKey="eStartH"
          mKey="eStartM"
          sKey="eStartS"
          h={input.eStartH}
          m={input.eStartM}
          s={input.eStartS}
          errors={errors}
          onH={(v) => set({ eStartH: v })}
          onM={(v) => set({ eStartM: v })}
          onS={(v) => set({ eStartS: v })}
        />
        <HmsFields
          title="End Time"
          hKey="eEndH"
          mKey="eEndM"
          sKey="eEndS"
          h={input.eEndH}
          m={input.eEndM}
          s={input.eEndS}
          errors={errors}
          onH={(v) => set({ eEndH: v })}
          onM={(v) => set({ eEndM: v })}
          onS={(v) => set({ eEndS: v })}
        />
        <label className="flex items-start gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="mt-0.5 size-4 rounded border-border"
            checked={input.elapsedNextDay}
            onChange={(e) => set({ elapsedNextDay: e.target.checked })}
          />
          <span>
            End is next day
            <span className="mt-0.5 block text-xs text-muted-foreground">
              Forces a full-day wrap when end ≤ start.
            </span>
          </span>
        </label>
        <label className="flex items-start gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="mt-0.5 size-4 rounded border-border"
            checked={input.elapsedAllowNegative}
            onChange={(e) => set({ elapsedAllowNegative: e.target.checked })}
          />
          <span>
            Allow negative (signed) difference
            <span className="mt-0.5 block text-xs text-muted-foreground">
              Do not wrap overnight; keep Te−Ts sign.
            </span>
          </span>
        </label>
        <DurationOut title="Duration" result={elapsed} />
      </div>

      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Clock time duration calculator
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Measure elapsed time between two clock times. Distinct from duration
            counters above.
          </p>
        </div>
        {errors.clockForm ? <FieldError message={errors.clockForm} /> : null}

        <fieldset>
          <legend className="mb-2 text-[13px] font-medium text-accent">
            Clock format
          </legend>
          <div className="flex flex-wrap gap-4">
            {(
              [
                ['12-hour', '12-hour'],
                ['24-hour', '24-hour'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="tdur-clock-format"
                  className="size-4 border-border"
                  checked={input.clockFormat === value}
                  onChange={() => set({ clockFormat: value })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <ClockHms
          title="Start clock time"
          prefix="cStart"
          h={input.cStartH}
          m={input.cStartM}
          s={input.cStartS}
          period={input.cStartPeriod}
          format={input.clockFormat}
          errors={errors}
          onH={(v) => set({ cStartH: v })}
          onM={(v) => set({ cStartM: v })}
          onS={(v) => set({ cStartS: v })}
          onPeriod={(v) => set({ cStartPeriod: v })}
        />
        <ClockHms
          title="End clock time"
          prefix="cEnd"
          h={input.cEndH}
          m={input.cEndM}
          s={input.cEndS}
          period={input.cEndPeriod}
          format={input.clockFormat}
          errors={errors}
          onH={(v) => set({ cEndH: v })}
          onM={(v) => set({ cEndM: v })}
          onS={(v) => set({ cEndS: v })}
          onPeriod={(v) => set({ cEndPeriod: v })}
        />
        <label className="flex items-start gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="mt-0.5 size-4 rounded border-border"
            checked={input.clockNextDay}
            onChange={(e) => set({ clockNextDay: e.target.checked })}
          />
          <span>
            End is next day / overnight
            <span className="mt-0.5 block text-xs text-muted-foreground">
              Also auto-applies when end is earlier than start.
            </span>
          </span>
        </label>
        <DurationOut title="Clock duration" result={clock} />
      </div>
    </div>
  );
}
