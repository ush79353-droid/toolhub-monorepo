'use client';

import { DogMeasurementDiagram } from './DogMeasurementDiagram';
import {
  CLEARANCES,
  type CrateClearanceId,
  type DogCrateSizeFieldErrors,
  type DogCrateSizeInput,
  type DogCrateSizeResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: DogCrateSizeInput;
  errors: DogCrateSizeFieldErrors;
  result: DogCrateSizeResult | null;
  onChange: (input: DogCrateSizeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogCrateSizeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DogCrateSizeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-medium text-accent">Dog measurements</p>
        <DogMeasurementDiagram />
        <div>
          <label className={labelClass} htmlFor="crate-h">
            Height
          </label>
          <div className={shellClass}>
            <input
              id="crate-h"
              className={inputClass}
              inputMode="decimal"
              value={input.heightCm}
              onChange={(e) => set({ heightCm: e.target.value })}
              aria-invalid={Boolean(errors.heightCm)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
          <FieldError message={errors.heightCm} />
        </div>
        <div>
          <label className={labelClass} htmlFor="crate-l">
            Length
          </label>
          <div className={shellClass}>
            <input
              id="crate-l"
              className={inputClass}
              inputMode="decimal"
              value={input.lengthCm}
              onChange={(e) => set({ lengthCm: e.target.value })}
              aria-invalid={Boolean(errors.lengthCm)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
          <FieldError message={errors.lengthCm} />
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-medium text-accent">Crate size</p>
        <fieldset>
          <legend className={labelClass}>Extra length</legend>
          <div className="flex flex-col gap-2">
            {(Object.keys(CLEARANCES) as CrateClearanceId[]).map((id) => (
              <label
                key={id}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="crate-clear"
                  checked={input.clearanceId === id}
                  onChange={() => set({ clearanceId: id })}
                />
                {CLEARANCES[id].label}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <p className={labelClass}>Minimal crate height</p>
          <div className={readClass}>
            {result ? `${result.minHeightCm.toFixed(1)} cm` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Minimal crate length</p>
          <div className={readClass}>
            {result ? `${result.minLengthCm.toFixed(1)} cm` : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
