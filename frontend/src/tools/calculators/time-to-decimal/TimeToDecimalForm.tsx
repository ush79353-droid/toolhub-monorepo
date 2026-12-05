'use client';

import type {
  DecimalTimeResult,
  TimeToDecimalFieldErrors,
  TimeToDecimalInput,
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
  input: TimeToDecimalInput;
  errors: TimeToDecimalFieldErrors;
  result: DecimalTimeResult | null;
  onChange: (next: TimeToDecimalInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function TimeToDecimalForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<TimeToDecimalInput>) =>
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
              <label className={labelClass} htmlFor="ttd-h">
                Hours (hh)
              </label>
              <div className="relative">
                <input
                  id="ttd-h"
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
              <label className={labelClass} htmlFor="ttd-m">
                Minutes (mm)
              </label>
              <div className="relative">
                <input
                  id="ttd-m"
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
              <label className={labelClass} htmlFor="ttd-s">
                Seconds (ss)
              </label>
              <div className="relative">
                <input
                  id="ttd-s"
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
            Decimal Time
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Same interval expressed as decimal hours, decimal minutes, and total
            seconds.
          </p>
        </div>
        <div className={sectionClass}>
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className={labelClass} htmlFor="ttd-dh">
                Hours
              </label>
              <div className="relative">
                <input
                  id="ttd-dh"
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
              <label className={labelClass} htmlFor="ttd-dm">
                Minutes
              </label>
              <div className="relative">
                <input
                  id="ttd-dm"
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
              <label className={labelClass} htmlFor="ttd-ds">
                Seconds
              </label>
              <div className="relative">
                <input
                  id="ttd-ds"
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
            <p className="mt-3 text-sm text-muted-foreground">
              {result.primaryLabel}
            </p>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              Enter a valid clock time to see decimal outputs.
            </p>
          )}
        </div>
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
