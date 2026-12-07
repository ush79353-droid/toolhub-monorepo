'use client';

import type {
  DogHarnessSizeFieldErrors,
  DogHarnessSizeInput,
  DogHarnessSizeResult,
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
  input: DogHarnessSizeInput;
  errors: DogHarnessSizeFieldErrors;
  result: DogHarnessSizeResult | null;
  onChange: (input: DogHarnessSizeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogHarnessSizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DogHarnessSizeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="harness-w">
            Dog weight
          </label>
          <div className={shellClass}>
            <input
              id="harness-w"
              className={inputClass}
              inputMode="decimal"
              value={input.weightKg}
              onChange={(e) => set({ weightKg: e.target.value })}
              aria-invalid={Boolean(errors.weightKg)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              kg
            </span>
          </div>
          <FieldError message={errors.weightKg} />
        </div>
        <div>
          <label className={labelClass} htmlFor="harness-g">
            Chest girth
          </label>
          <div className={shellClass}>
            <input
              id="harness-g"
              className={inputClass}
              inputMode="decimal"
              value={input.girthCm}
              onChange={(e) => set({ girthCm: e.target.value })}
              aria-invalid={Boolean(errors.girthCm)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
          <FieldError message={errors.girthCm} />
          <p className="mt-1 text-xs text-muted-foreground">
            Measure just behind the front legs at the widest ribcage.
          </p>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-medium text-accent">Chart ranges</p>
        <div>
          <p className={labelClass}>Weight for this girth</p>
          <div className={readClass}>
            {result
              ? `${result.minWeightKg.toFixed(1)} – ${result.maxWeightKg.toFixed(1)} kg`
              : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Girth for this weight</p>
          <div className={readClass}>
            {result
              ? `${result.minGirthCm.toFixed(1)} – ${result.maxGirthCm.toFixed(1)} cm`
              : '—'}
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
