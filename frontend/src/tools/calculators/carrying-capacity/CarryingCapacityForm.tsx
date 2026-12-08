'use client';

import type {
  CarryingCapacityFieldErrors,
  CarryingCapacityInput,
  CarryingCapacityResult,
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
  input: CarryingCapacityInput;
  errors: CarryingCapacityFieldErrors;
  result: CarryingCapacityResult | null;
  onChange: (input: CarryingCapacityInput) => void;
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
  onChange,
}: {
  id: string;
  label: string;
  value: string;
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
          autoComplete="off"
        />
      </div>
    </div>
  );
}

export function CarryingCapacityForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CarryingCapacityInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <Num
          id="cc-n"
          label="Number of individuals (N)"
          value={input.individualsN}
          onChange={(individualsN) => set({ individualsN })}
        />
        <Num
          id="cc-cp"
          label="Change in population (Cp)"
          value={input.changeCp}
          onChange={(changeCp) => set({ changeCp })}
        />
        <Num
          id="cc-r"
          label="Intrinsic rate of change (r)"
          value={input.rateR}
          onChange={(rateR) => set({ rateR })}
        />
        <div>
          <p className={labelClass}>Carrying capacity (K)</p>
          <div className={readClass}>
            {result ? String(result.carryingCapacityK) : '—'}
          </div>
        </div>
      </div>
      {result ? (
        <p className="text-sm text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? <FieldError message={errors.form} /> : null}
      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </div>
  );
}
