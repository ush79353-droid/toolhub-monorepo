'use client';

import { CONTEXT_OPTIONS } from './calculation';
import { PediatricEpinephrineResults } from './PediatricEpinephrineResults';
import { convertWeightDisplay } from './validation';
import type {
  EpiContext,
  PediatricEpinephrineFieldErrors,
  PediatricEpinephrineInput,
  PediatricEpinephrineResult,
  WeightUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const optionClass =
  'flex items-start gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: PediatricEpinephrineInput;
  errors: PediatricEpinephrineFieldErrors;
  result: PediatricEpinephrineResult | null;
  onChange: (input: PediatricEpinephrineInput) => void;
}

export function PediatricEpinephrineForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PediatricEpinephrineInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational epinephrine volume worksheet using AHA/PALS (arrest IV/IO),
        historical ET tables, AAAAI 2023 anaphylaxis IM, and common nebulized
        croup teaching doses. Omni screenshot maxes for IV arrest are not used
        when they conflict with AHA (max 1 mg IV/IO). Not an emergency
        substitute. Weight starts blank.
      </p>

      <div>
        <label className={labelClass} htmlFor="epi-weight">
          Child&apos;s weight
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="epi-weight"
              className={inputClass}
              inputMode="decimal"
              value={input.weight}
              onChange={(e) => set({ weight: e.target.value })}
              aria-invalid={Boolean(errors.weight)}
              autoComplete="off"
            />
          </div>
          <select
            className={selectClass}
            value={input.weightUnit}
            aria-label="Weight unit"
            onChange={(e) => {
              const next = e.target.value as WeightUnit;
              set({
                weightUnit: next,
                weight: convertWeightDisplay(
                  input.weight,
                  input.weightUnit,
                  next,
                ),
              });
            }}
          >
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </div>
        {errors.weight ? (
          <p className="mt-1 text-xs text-rose-600">{errors.weight}</p>
        ) : null}
      </div>

      <fieldset>
        <legend className={labelClass}>Indication / administration</legend>
        <div className="space-y-2">
          {CONTEXT_OPTIONS.map((opt) => (
            <label key={opt.value} className={optionClass}>
              <input
                type="radio"
                name="epi-context"
                className="mt-0.5 accent-[var(--accent)]"
                checked={input.context === opt.value}
                onChange={() => set({ context: opt.value as EpiContext })}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
        {errors.context ? (
          <p className="mt-1 text-xs text-rose-600">{errors.context}</p>
        ) : null}
      </fieldset>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <PediatricEpinephrineResults result={result} />
    </div>
  );
}
