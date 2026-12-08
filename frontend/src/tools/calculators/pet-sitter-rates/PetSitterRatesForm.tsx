'use client';

import type {
  PetSitterRatesFieldErrors,
  PetSitterRatesInput,
  PetSitterRatesResult,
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
  input: PetSitterRatesInput;
  errors: PetSitterRatesFieldErrors;
  result: PetSitterRatesResult | null;
  onChange: (input: PetSitterRatesInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function PetSitterRatesForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PetSitterRatesInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="ps-h">
            The number of hours pet sitting
          </label>
          <div className={shellClass}>
            <input
              id="ps-h"
              className={inputClass}
              inputMode="decimal"
              value={input.hoursSitting}
              onChange={(e) => set({ hoursSitting: e.target.value })}
              aria-invalid={Boolean(errors.hoursSitting)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              hrs
            </span>
          </div>
          <FieldError message={errors.hoursSitting} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ps-d">
            Days of care
          </label>
          <div className={shellClass}>
            <input
              id="ps-d"
              className={inputClass}
              inputMode="decimal"
              value={input.daysOfCare}
              onChange={(e) => set({ daysOfCare: e.target.value })}
              aria-invalid={Boolean(errors.daysOfCare)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              days
            </span>
          </div>
          <FieldError message={errors.daysOfCare} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ps-c">
            Pet sitting cost
          </label>
          <div className={shellClass}>
            <input
              id="ps-c"
              className={inputClass}
              inputMode="decimal"
              value={input.petSittingCost}
              onChange={(e) => set({ petSittingCost: e.target.value })}
              aria-invalid={Boolean(errors.petSittingCost)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              PKR
            </span>
          </div>
          <FieldError message={errors.petSittingCost} />
        </div>
        <div>
          <p className={labelClass}>Pet sitting rate</p>
          <div className={readClass}>
            {result ? `${result.petSittingRate} PKR/h` : '—'}
          </div>
        </div>
      </div>
      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
    </div>
  );
}
