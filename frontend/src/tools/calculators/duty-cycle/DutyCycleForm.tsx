'use client';

import {
  GUIDANCE_NOTE,
  TIME_UNITS,
  type CalcMode,
  type DcFieldErrors,
  type DutyCycleInput,
  type DutyCycleResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: DutyCycleInput;
  errors: DcFieldErrors;
  result: DutyCycleResult | null;
  onChange: (next: DutyCycleInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function UnitSelect({
  id,
  value,
  onChange,
}: {
  id: string;
  value: TimeUnit;
  onChange: (u: TimeUnit) => void;
}) {
  return (
    <select
      id={id}
      className={selectClass}
      value={value}
      aria-label="Time unit"
      onChange={(e) => onChange(e.target.value as TimeUnit)}
    >
      {TIME_UNITS.map((u) => (
        <option key={u.value} value={u.value}>
          {u.label}
        </option>
      ))}
    </select>
  );
}

export function DutyCycleForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<DutyCycleInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>Find the duty cycle</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="dc-mode"
              checked={input.mode === 'pwm'}
              onChange={() => patch({ mode: 'pwm' as CalcMode })}
              className="accent-primary"
            />
            PWM signal
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="dc-mode"
              checked={input.mode === 'pulse-width'}
              onChange={() => patch({ mode: 'pulse-width' as CalcMode })}
              className="accent-primary"
            />
            Pulse width
          </label>
        </div>
      </div>

      {input.mode === 'pwm' ? (
        <>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="dc-ton">
              Pulse width (tON)
            </label>
            <div className="flex gap-2">
              <input
                id="dc-ton"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.pulseWidth}
                onChange={(e) => patch({ pulseWidth: e.target.value })}
                aria-invalid={Boolean(errors.pulseWidth)}
              />
              <UnitSelect
                id="dc-ton-unit"
                value={input.pulseWidthUnit}
                onChange={(pulseWidthUnit) => patch({ pulseWidthUnit })}
              />
            </div>
            <FieldError message={errors.pulseWidth} />
          </div>

          <div className={sectionClass}>
            <label className={labelClass} htmlFor="dc-period">
              Period (T)
            </label>
            <div className="flex gap-2">
              <input
                id="dc-period"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.period}
                onChange={(e) => patch({ period: e.target.value })}
                aria-invalid={Boolean(errors.period)}
              />
              <UnitSelect
                id="dc-period-unit"
                value={input.periodUnit}
                onChange={(periodUnit) => patch({ periodUnit })}
              />
            </div>
            <FieldError message={errors.period} />
          </div>
        </>
      ) : (
        <>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="dc-duty">
              Duty cycle (D)
            </label>
            <div className="flex gap-2">
              <input
                id="dc-duty"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.dutyCyclePct}
                onChange={(e) => patch({ dutyCyclePct: e.target.value })}
                aria-invalid={Boolean(errors.dutyCyclePct)}
              />
              <span className="inline-flex h-11 items-center rounded-lg border border-border bg-muted/40 px-3 text-sm text-muted-foreground">
                %
              </span>
            </div>
            <FieldError message={errors.dutyCyclePct} />
          </div>

          <div className={sectionClass}>
            <label className={labelClass} htmlFor="dc-period-pw">
              Period (T)
            </label>
            <div className="flex gap-2">
              <input
                id="dc-period-pw"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.period}
                onChange={(e) => patch({ period: e.target.value })}
                aria-invalid={Boolean(errors.period)}
              />
              <UnitSelect
                id="dc-period-pw-unit"
                value={input.periodUnit}
                onChange={(periodUnit) => patch({ periodUnit })}
              />
            </div>
            <FieldError message={errors.period} />
          </div>
        </>
      )}

      <div className={outClass}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-accent">Results</p>
          <div className="flex items-center gap-2">
            <label
              className="text-xs text-muted-foreground"
              htmlFor="dc-result-unit"
            >
              Time unit
            </label>
            <UnitSelect
              id="dc-result-unit"
              value={input.resultTimeUnit}
              onChange={(resultTimeUnit) => patch({ resultTimeUnit })}
            />
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="dc-out-duty">
              Duty cycle (D)
            </label>
            <input
              id="dc-out-duty"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displayDuty ?? '—'}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="dc-out-ton">
              Pulse width (tON)
            </label>
            <input
              id="dc-out-ton"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displayPulseOn ?? '—'}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="dc-out-toff">
              Pulse-off time (tOFF)
            </label>
            <input
              id="dc-out-toff"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displayPulseOff ?? '—'}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="dc-out-f">
              Frequency (f)
            </label>
            <input
              id="dc-out-f"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displayFrequency ?? '—'}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
