'use client';

import type {
  TimeToHoursFieldErrors,
  TimeToHoursInput,
  TimeToHoursResult,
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

interface Props {
  input: TimeToHoursInput;
  errors: TimeToHoursFieldErrors;
  result: TimeToHoursResult | null;
  onChange: (next: TimeToHoursInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function TimeToHoursForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<TimeToHoursInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Clock time (hh:mm:ss)
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Enter hours, minutes, and seconds. Decimal hours update
            automatically.
          </p>
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}
        <div className={sectionClass}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {(
              [
                ['hours', 'Hours (hh)', input.hours, errors.hours, 'hrs'],
                [
                  'minutes',
                  'Minutes (mm)',
                  input.minutes,
                  errors.minutes,
                  'min',
                ],
                [
                  'seconds',
                  'Seconds (ss)',
                  input.seconds,
                  errors.seconds,
                  'sec',
                ],
              ] as const
            ).map(([key, label, value, err, unit]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`tth-${key}`}>
                  {label}
                </label>
                <div className="relative">
                  <input
                    id={`tth-${key}`}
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
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Decimal time
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Clock time expressed as decimal hours.
          </p>
        </div>
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="tth-out-hours">
            Hours
          </label>
          <div className="relative">
            <input
              id="tth-out-hours"
              type="text"
              className={outputClass}
              value={result?.formattedHours ?? ''}
              placeholder="—"
              readOnly
              tabIndex={0}
            />
            <span className={suffixClass}>hrs</span>
          </div>
          {result ? (
            <p className="mt-3 text-sm text-muted-foreground">
              {result.primaryLabel}
            </p>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              Enter a valid clock time to see decimal hours.
            </p>
          )}
        </div>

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
          <ol className="list-decimal space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 pl-8 text-sm text-amber-950">
            {result.steps.map((step) => (
              <li key={step.description}>
                <span className="font-medium">{step.description}.</span>{' '}
                <span className="tabular-nums">
                  {step.calculation} = {step.result}
                </span>
              </li>
            ))}
            <li>
              <span className="font-medium">Final result:</span>{' '}
              <span className="tabular-nums">{result.formattedHours} hours</span>
            </li>
          </ol>
        ) : null}

        <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
      </div>
    </div>
  );
}
