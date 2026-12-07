'use client';

import type {
  DogOnionToxicityFieldErrors,
  DogOnionToxicityInput,
  DogOnionToxicityResult,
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
  input: DogOnionToxicityInput;
  errors: DogOnionToxicityFieldErrors;
  result: DogOnionToxicityResult | null;
  onChange: (input: DogOnionToxicityInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogOnionToxicityForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DogOnionToxicityInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p
        className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950"
        role="note"
      >
        Onions share toxic substances with garlic, chives, and leeks. Not a
        diagnosis — call a veterinarian or poison hotline for any ingestion.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="dog-onion-weight">
            Your dog&apos;s weight
          </label>
          <div className={shellClass}>
            <input
              id="dog-onion-weight"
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
          <label className={labelClass} htmlFor="dog-onion-consumed">
            Consumed amount
          </label>
          <div className={shellClass}>
            <input
              id="dog-onion-consumed"
              className={inputClass}
              inputMode="decimal"
              value={input.consumedGrams}
              onChange={(e) => set({ consumedGrams: e.target.value })}
              aria-invalid={Boolean(errors.consumedGrams)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              g
            </span>
          </div>
          <FieldError message={errors.consumedGrams} />
        </div>

        <p className={labelClass}>Your dog&apos;s toxic doses</p>
        <div>
          <p className="mb-1 text-xs text-muted-foreground">Toxic dose</p>
          <div className={readClass}>
            {result ? `${result.toxicDoseGrams.toFixed(2)} g` : '—'}
          </div>
        </div>
        <div>
          <p className="mb-1 text-xs text-muted-foreground">Serious toxicity</p>
          <div className={readClass}>
            {result ? `${result.seriousToxicityGrams.toFixed(2)} g` : '—'}
          </div>
        </div>

        {result ? (
          <p
            className={`text-sm ${
              result.risk === 'below_toxic' ? 'text-accent' : 'text-rose-700'
            }`}
          >
            {result.interpretation}
          </p>
        ) : null}
      </div>
    </div>
  );
}
