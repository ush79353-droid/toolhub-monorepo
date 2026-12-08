'use client';

import type {
  MutationRateFieldErrors,
  MutationRateInput,
  MutationRateMethod,
  MutationRateResult,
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
  input: MutationRateInput;
  errors: MutationRateFieldErrors;
  result: MutationRateResult | null;
  onChange: (input: MutationRateInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function MutationRateForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<MutationRateInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">
          Detect mutation rate by
        </legend>
        <div className="flex flex-col gap-2 text-sm text-accent">
          {(
            [
              ['phenotypic', 'Per-locus phenotypic method'],
              ['genomic', 'Per-site genomic method'],
              ['fluctuation', 'Per-division fluctuation method'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="mr-method"
                checked={input.method === value}
                onChange={() => set({ method: value as MutationRateMethod })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={sectionClass}>
        {input.method === 'phenotypic' ? (
          <>
            <Num
              id="mr-x"
              label="Mutant offspring (x)"
              value={input.mutantOffsprings}
              error={errors.mutantOffsprings}
              onChange={(v) => set({ mutantOffsprings: v })}
            />
            <Num
              id="mr-n"
              label="Total offspring (N)"
              value={input.totalOffsprings}
              error={errors.totalOffsprings}
              onChange={(v) => set({ totalOffsprings: v })}
            />
          </>
        ) : null}
        {input.method === 'genomic' ? (
          <>
            <Num
              id="mr-m"
              label="Mutants"
              value={input.mutants}
              error={errors.mutants}
              onChange={(v) => set({ mutants: v })}
            />
            <Num
              id="mr-g"
              label="Generations"
              value={input.generations}
              error={errors.generations}
              onChange={(v) => set({ generations: v })}
            />
            <Num
              id="mr-s"
              label="Sequence size (sites)"
              value={input.sequenceSize}
              error={errors.sequenceSize}
              onChange={(v) => set({ sequenceSize: v })}
            />
          </>
        ) : null}
        {input.method === 'fluctuation' ? (
          <>
            <Num
              id="mr-p0"
              label="Zero-mutant fraction (P₀)"
              value={input.zeroMutants}
              error={errors.zeroMutants}
              onChange={(v) => set({ zeroMutants: v })}
            />
            <Num
              id="mr-cells"
              label="Total cells (N)"
              value={input.totalCells}
              error={errors.totalCells}
              onChange={(v) => set({ totalCells: v })}
            />
          </>
        ) : null}
        <div>
          <p className={labelClass}>Mutation rate (μ)</p>
          <div className={readClass}>
            {result ? result.mutationRate.toExponential(6) : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
    </div>
  );
}
