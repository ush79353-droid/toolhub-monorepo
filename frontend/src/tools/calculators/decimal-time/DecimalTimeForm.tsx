'use client';

import type {
  DecimalTimeFieldErrors,
  DecimalTimeFormInput,
  DecimalTimeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 pr-14 text-sm font-medium tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: DecimalTimeFormInput;
  errors: DecimalTimeFieldErrors;
  result: DecimalTimeResult | null;
  showSteps: boolean;
  onChange: (next: DecimalTimeFormInput) => void;
  onShowStepsChange: (next: boolean) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DecimalTimeForm({
  input,
  errors,
  result,
  showSteps,
  onChange,
  onShowStepsChange,
}: Props) {
  const set = (patch: Partial<DecimalTimeFormInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-5">
      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Clock time (hh:mm:ss)
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Enter hours, minutes, and seconds. Decimal equivalents update
            automatically.
          </p>
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}
        <div className={sectionClass}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="dtc-h">
                Hours (hh)
              </label>
              <div className="relative">
                <input
                  id="dtc-h"
                  type="text"
                  inputMode="numeric"
                  className={`${inputClass} pr-12`}
                  value={input.hours}
                  placeholder="0"
                  onChange={(e) => set({ hours: e.target.value })}
                  aria-invalid={Boolean(errors.hours)}
                />
                <span className={suffixClass}>hrs</span>
              </div>
              <FieldError message={errors.hours} />
            </div>
            <div>
              <label className={labelClass} htmlFor="dtc-m">
                Minutes (mm)
              </label>
              <div className="relative">
                <input
                  id="dtc-m"
                  type="text"
                  inputMode="numeric"
                  className={`${inputClass} pr-12`}
                  value={input.minutes}
                  placeholder="0"
                  onChange={(e) => set({ minutes: e.target.value })}
                  aria-invalid={Boolean(errors.minutes)}
                />
                <span className={suffixClass}>min</span>
              </div>
              <FieldError message={errors.minutes} />
            </div>
            <div>
              <label className={labelClass} htmlFor="dtc-s">
                Seconds (ss)
              </label>
              <div className="relative">
                <input
                  id="dtc-s"
                  type="text"
                  inputMode="numeric"
                  className={`${inputClass} pr-12`}
                  value={input.seconds}
                  placeholder="0"
                  onChange={(e) => set({ seconds: e.target.value })}
                  aria-invalid={Boolean(errors.seconds)}
                />
                <span className={suffixClass}>sec</span>
              </div>
              <FieldError message={errors.seconds} />
            </div>
          </div>
        </div>
      </div>

      <div className={cardClass} aria-live="polite">
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Decimal time
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Total duration as decimal hours, decimal minutes, and total seconds.
            Fractional hour/minute describe the clock remainder only.
          </p>
        </div>
        <div className={sectionClass}>
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className={labelClass} htmlFor="dtc-dh">
                Hours
              </label>
              <div className="relative">
                <input
                  id="dtc-dh"
                  type="text"
                  className={outputClass}
                  value={result?.formattedHours ?? ''}
                  placeholder="—"
                  readOnly
                  tabIndex={0}
                />
                <span className={suffixClass}>hrs</span>
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="dtc-dm">
                Minutes
              </label>
              <div className="relative">
                <input
                  id="dtc-dm"
                  type="text"
                  className={outputClass}
                  value={result?.formattedMinutes ?? ''}
                  placeholder="—"
                  readOnly
                  tabIndex={0}
                />
                <span className={suffixClass}>min</span>
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="dtc-ds">
                Seconds
              </label>
              <div className="relative">
                <input
                  id="dtc-ds"
                  type="text"
                  className={outputClass}
                  value={result?.formattedSeconds ?? ''}
                  placeholder="—"
                  readOnly
                  tabIndex={0}
                />
                <span className={suffixClass}>sec</span>
              </div>
            </div>
          </div>
          {result ? (
            <div className="mt-3 space-y-1 text-sm text-muted-foreground">
              <p>{result.primaryLabel}</p>
              <p>
                Fractional hour: {result.formattedFractionalHour} · Fractional
                minute: {result.formattedFractionalMinute}
              </p>
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              Enter a valid clock time to see decimal outputs.
            </p>
          )}
        </div>

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border text-primary focus:ring-2 focus:ring-ring"
            checked={showSteps}
            onChange={(e) => onShowStepsChange(e.target.checked)}
          />
          See step-by-step solutions?
        </label>

        {showSteps && result ? (
          <ol className="list-decimal space-y-1.5 pl-5 text-sm text-muted-foreground">
            {result.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        ) : null}

        {result ? (
          <>
            <p className="text-xs text-muted-foreground">{result.modelNote}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
