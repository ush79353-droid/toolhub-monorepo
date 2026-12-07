'use client';

import {
  GUIDANCE_NOTE,
  type ThdFieldErrors,
  type ThdInput,
  type ThdResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: ThdInput;
  errors: ThdFieldErrors;
  result: ThdResult | null;
  onChange: (next: ThdInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ThdForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="thd-att">
            Distortion attenuation
          </label>
          <div className={shellClass}>
            <input
              id="thd-att"
              className={inputClass}
              inputMode="decimal"
              value={input.attenuationDb}
              onChange={(e) =>
                onChange({
                  ...input,
                  attenuationDb: e.target.value,
                  lastEdited: 'attenuationDb',
                })
              }
              placeholder="Enter attenuation in dB"
              autoComplete="off"
              aria-invalid={Boolean(errors.attenuationDb)}
            />
            <span className="pr-3 text-xs font-medium text-muted-foreground">
              dB
            </span>
          </div>
          <FieldError message={errors.attenuationDb} />
        </div>

        <div>
          <label className={labelClass} htmlFor="thd-pct">
            Distortion factor (THD)
          </label>
          <div className={shellClass}>
            <input
              id="thd-pct"
              className={inputClass}
              inputMode="decimal"
              value={input.thdPercent}
              onChange={(e) =>
                onChange({
                  ...input,
                  thdPercent: e.target.value,
                  lastEdited: 'thdPercent',
                })
              }
              placeholder="Enter distortion percentage"
              autoComplete="off"
              aria-invalid={Boolean(errors.thdPercent)}
            />
            <span className="pr-3 text-xs font-medium text-muted-foreground">
              %
            </span>
          </div>
          <FieldError message={errors.thdPercent} />
        </div>
      </div>

      <div className={outClass}>
        <p className="text-[13px] font-medium text-accent">Calculation status</p>
        <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
          {result?.statusLabel ?? 'Enter a value in either field'}
        </p>
        {result?.zeroDistortion ? (
          <p className="mt-2 text-xs text-amber-800">
            0% THD has no finite logarithmic attenuation (mathematically −∞ dB).
            The dB field is left blank intentionally.
          </p>
        ) : null}
      </div>
    </div>
  );
}
