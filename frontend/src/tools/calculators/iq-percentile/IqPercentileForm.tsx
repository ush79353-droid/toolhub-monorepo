'use client';

import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { SD_OPTIONS } from './calculation';
import type {
  IqPercentileFieldErrors,
  IqPercentileInput,
  IqStandardDeviation,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: IqPercentileInput;
  errors: IqPercentileFieldErrors;
  onChange: (input: IqPercentileInput) => void;
}

export function IqPercentileForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<IqPercentileInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4 rounded-2xl border border-border bg-white p-4 sm:p-5"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Converts an IQ score to a percentile on a normal distribution (mean 100).
        Theoretical model only — not a test score or diagnosis.
      </p>

      <div>
        <label className={labelClass} htmlFor="iq-score">
          IQ score
          <InfoTooltip text="Enter a whole or decimal IQ score on the scale implied by your selected standard deviation. This field is not stored or transmitted." />
        </label>
        <input
          id="iq-score"
          className={`${inputClass} ${errors.iqScore ? 'border-rose-400' : ''}`}
          type="text"
          inputMode="decimal"
          value={input.iqScore}
          onChange={(e) => set({ iqScore: e.target.value })}
          aria-invalid={Boolean(errors.iqScore)}
        />
        {errors.iqScore ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.iqScore}
          </p>
        ) : null}
      </div>

      <fieldset>
        <legend className={labelClass}>
          Standard deviation
          <InfoTooltip text="σ = 15 (Wechsler-class and Stanford-Binet style scales). σ = 16 (Cattell Culture Fair III). The mean stays 100; only the spread changes." />
        </legend>
        <div className="flex flex-col gap-2">
          {SD_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex min-h-11 cursor-pointer items-start gap-2 rounded-lg border border-border px-3 py-2.5 text-sm text-accent has-[:checked]:border-primary/40 has-[:checked]:bg-muted/25"
            >
              <input
                type="radio"
                name="iq-sd"
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                checked={input.standardDeviation === opt.value}
                onChange={() =>
                  set({ standardDeviation: opt.value as IqStandardDeviation })
                }
              />
              <span>
                <span className="font-medium tabular-nums">{opt.label}</span>
                <span className="ml-1.5 text-muted-foreground">({opt.hint})</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </form>
  );
}