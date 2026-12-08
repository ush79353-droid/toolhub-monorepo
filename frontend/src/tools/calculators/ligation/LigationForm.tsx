'use client';

import {
  LIGATION_RATIOS,
  type LigationFieldErrors,
  type LigationInput,
  type LigationRatio,
  type LigationResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: LigationInput;
  errors: LigationFieldErrors;
  result: LigationResult | null;
  onChange: (input: LigationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function LigationForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<LigationInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="lig-ins">
            Insert length
          </label>
          <div className={shellClass}>
            <input
              id="lig-ins"
              className={inputClass}
              inputMode="decimal"
              value={input.insertLengthKb}
              onChange={(e) => set({ insertLengthKb: e.target.value })}
              aria-invalid={Boolean(errors.insertLengthKb)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              kb
            </span>
          </div>
          <FieldError message={errors.insertLengthKb} />
        </div>
        <div>
          <label className={labelClass} htmlFor="lig-vec">
            Vector length
          </label>
          <div className={shellClass}>
            <input
              id="lig-vec"
              className={inputClass}
              inputMode="decimal"
              value={input.vectorLengthKb}
              onChange={(e) => set({ vectorLengthKb: e.target.value })}
              aria-invalid={Boolean(errors.vectorLengthKb)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              kb
            </span>
          </div>
          <FieldError message={errors.vectorLengthKb} />
        </div>
        <div>
          <label className={labelClass} htmlFor="lig-vm">
            Vector mass
          </label>
          <div className={shellClass}>
            <input
              id="lig-vm"
              className={inputClass}
              inputMode="decimal"
              value={input.vectorMassNg}
              onChange={(e) => set({ vectorMassNg: e.target.value })}
              aria-invalid={Boolean(errors.vectorMassNg)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              ng
            </span>
          </div>
          <FieldError message={errors.vectorMassNg} />
        </div>
        <div>
          <label className={labelClass} htmlFor="lig-ratio">
            Insert/vector ratio
          </label>
          <select
            id="lig-ratio"
            className={selectClass}
            value={input.ratio}
            onChange={(e) =>
              set({ ratio: Number(e.target.value) as LigationRatio })
            }
          >
            {LIGATION_RATIOS.map((r) => (
              <option key={r} value={r}>
                {r}:1
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className={labelClass}>Insert mass</p>
          <div className={readClass}>
            {result ? `${result.insertMassNg} ng` : '—'}
          </div>
        </div>
      </div>
      {result ? (
        <div className="rounded-xl border border-border bg-white p-3 text-sm text-muted-foreground sm:p-4">
          <p className="font-medium text-accent">{result.interpretation}</p>
          <p className="mt-2 text-xs">{result.disclaimer}</p>
        </div>
      ) : null}
    </div>
  );
}
