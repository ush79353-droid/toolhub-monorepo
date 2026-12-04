'use client';

import type {
  ConversionMode,
  DecimalField,
  HoursToDecimalFieldErrors,
  HoursToDecimalInput,
  HoursToDecimalResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 pr-12 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 pr-14 text-sm font-medium tabular-nums text-primary outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: HoursToDecimalInput;
  errors: HoursToDecimalFieldErrors;
  result: HoursToDecimalResult | null;
  onChange: (next: HoursToDecimalInput) => void;
}

export function HoursToDecimalForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<HoursToDecimalInput>) =>
    onChange({ ...input, ...patch });

  const setMode = (mode: ConversionMode) => set({ mode });

  const setDecimal = (field: DecimalField, value: string) =>
    set({ [field]: value, lastDecimalField: field } as Partial<HoursToDecimalInput>);

  const isClock = input.mode === 'hours-to-decimal';

  return (
    <div className="space-y-4">
      <div className={cardClass}>
        <h3 className="text-[15px] font-semibold text-accent">Mode</h3>
        <div className="flex flex-col gap-2" role="radiogroup" aria-label="Conversion mode">
          {(
            [
              { value: 'hours-to-decimal' as ConversionMode, label: 'Hours to decimal' },
              { value: 'decimal-to-hours' as ConversionMode, label: 'Decimal to hours' },
            ] as const
          ).map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="htd-mode"
                className="h-4 w-4 border-border text-primary focus:ring-ring"
                checked={input.mode === opt.value}
                onChange={() => setMode(opt.value)}
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {isClock ? (
        <>
          <div className={cardClass}>
            <h3 className="text-[15px] font-semibold text-accent">
              Clock time (hh:mm:ss)
            </h3>
            <div className={sectionClass}>
              <div className="grid grid-cols-1 gap-3">
                {(
                  [
                    ['hours', 'Hours (hh)', input.hours, errors.hours, 'hrs'],
                    ['minutes', 'Minutes (mm)', input.minutes, errors.minutes, 'min'],
                    ['seconds', 'Seconds (ss)', input.seconds, errors.seconds, 'sec'],
                  ] as const
                ).map(([key, label, value, err, unit]) => (
                  <div key={key}>
                    <label className={labelClass} htmlFor={`htd-${key}`}>
                      {label}
                    </label>
                    <div className="relative">
                      <input
                        id={`htd-${key}`}
                        type="text"
                        inputMode="numeric"
                        className={inputClass}
                        value={value}
                        placeholder="0"
                        onChange={(e) => set({ [key]: e.target.value })}
                        aria-invalid={Boolean(err)}
                      />
                      <span className={suffixClass}>{unit}</span>
                    </div>
                    <FieldError message={err} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={cardClass} aria-live="polite">
            <h3 className="text-[15px] font-semibold text-accent">
              Decimal time
            </h3>
            <div className={sectionClass}>
              <div className="grid grid-cols-1 gap-3">
                {(
                  [
                    ['dh', 'Hours', result?.formattedDecimalHours, 'hrs'],
                    ['dm', 'Minutes', result?.formattedDecimalMinutes, 'min'],
                    ['ds', 'Seconds', result?.formattedDecimalSeconds, 'sec'],
                  ] as const
                ).map(([id, label, value, unit]) => (
                  <div key={id}>
                    <label className={labelClass} htmlFor={`htd-out-${id}`}>
                      {label}
                    </label>
                    <div className="relative">
                      <input
                        id={`htd-out-${id}`}
                        type="text"
                        className={outputClass}
                        value={value ?? ''}
                        placeholder="—"
                        readOnly
                        tabIndex={0}
                      />
                      <span className={suffixClass}>{unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className={cardClass}>
            <h3 className="text-[15px] font-semibold text-accent">
              Decimal time
            </h3>
            <p className="text-xs text-muted-foreground">
              Edit the field you want to convert from. The last-edited value
              drives the clock-time result.
            </p>
            <div className={sectionClass}>
              <div className="grid grid-cols-1 gap-3">
                {(
                  [
                    [
                      'decimalHours',
                      'Decimal hours',
                      input.decimalHours,
                      errors.decimalHours,
                      'hrs',
                    ],
                    [
                      'decimalMinutes',
                      'Decimal minutes',
                      input.decimalMinutes,
                      errors.decimalMinutes,
                      'min',
                    ],
                    [
                      'decimalSeconds',
                      'Decimal seconds',
                      input.decimalSeconds,
                      errors.decimalSeconds,
                      'sec',
                    ],
                  ] as const
                ).map(([field, label, value, err, unit]) => (
                  <div key={field}>
                    <label className={labelClass} htmlFor={`htd-${field}`}>
                      {label}
                      {input.lastDecimalField === field ? (
                        <span className="text-xs font-normal text-primary">
                          (active)
                        </span>
                      ) : null}
                    </label>
                    <div className="relative">
                      <input
                        id={`htd-${field}`}
                        type="text"
                        inputMode="decimal"
                        className={inputClass}
                        value={value}
                        placeholder="0"
                        onChange={(e) =>
                          setDecimal(field as DecimalField, e.target.value)
                        }
                        aria-invalid={Boolean(err)}
                      />
                      <span className={suffixClass}>{unit}</span>
                    </div>
                    <FieldError message={err} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={cardClass} aria-live="polite">
            <h3 className="text-[15px] font-semibold text-accent">
              Clock time (hh:mm:ss)
            </h3>
            <div className={sectionClass}>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {(
                  [
                    ['oh', 'Hours', result ? String(result.clockHours) : '', 'hrs'],
                    [
                      'om',
                      'Minutes',
                      result ? String(result.clockMinutes) : '',
                      'min',
                    ],
                    [
                      'os',
                      'Seconds',
                      result ? String(result.clockSeconds) : '',
                      'sec',
                    ],
                  ] as const
                ).map(([id, label, value, unit]) => (
                  <div key={id}>
                    <label className={labelClass} htmlFor={`htd-clk-${id}`}>
                      {label}
                    </label>
                    <div className="relative">
                      <input
                        id={`htd-clk-${id}`}
                        type="text"
                        className={outputClass}
                        value={value}
                        placeholder="—"
                        readOnly
                        tabIndex={0}
                      />
                      <span className={suffixClass}>{unit}</span>
                    </div>
                  </div>
                ))}
              </div>
              {result ? (
                <p className="mt-2 text-sm text-muted-foreground">
                  {result.primaryLabel}
                </p>
              ) : null}
            </div>
          </div>
        </>
      )}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-border text-primary focus:ring-2 focus:ring-ring"
          checked={input.showSteps}
          onChange={(e) => set({ showSteps: e.target.checked })}
        />
        See step-by-step solutions?
      </label>

      {input.showSteps && result ? (
        <ol className="list-decimal space-y-1.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 pl-8 text-sm text-amber-950">
          {result.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
