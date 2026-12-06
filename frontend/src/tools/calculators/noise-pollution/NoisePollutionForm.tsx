'use client';

import { NoisePollutionResults } from './NoisePollutionResults';
import type {
  NoisePollutionFieldErrors,
  NoisePollutionInput,
  NoisePollutionResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 shrink-0 border-l border-border bg-muted/40 px-3 text-xs text-accent';

interface Props {
  input: NoisePollutionInput;
  errors: NoisePollutionFieldErrors;
  result: NoisePollutionResult | null;
  onChange: (input: NoisePollutionInput) => void;
}

export function NoisePollutionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimates the NIOSH recommended maximum continuous exposure time from
        an A-weighted level (dBA). Leave blank until you have a measured or
        estimated level — nothing is prefilled.
      </p>

      <div>
        <label className={labelClass} htmlFor="noise-level-dba">
          Noise exposure level (L)
        </label>
        <div className={shellClass}>
          <input
            id="noise-level-dba"
            className={inputClass}
            inputMode="decimal"
            value={input.levelDba}
            onChange={(e) => onChange({ levelDba: e.target.value })}
            aria-invalid={Boolean(errors.levelDba)}
            autoComplete="off"
            placeholder=""
          />
          <span className={unitClass} aria-hidden>
            dBA
          </span>
        </div>
        {errors.levelDba ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.levelDba}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div>
        <h3 className="mb-3 border-b border-border pb-1 text-sm font-semibold text-accent">
          Results
        </h3>
        <NoisePollutionResults result={result} />
      </div>
    </div>
  );
}
