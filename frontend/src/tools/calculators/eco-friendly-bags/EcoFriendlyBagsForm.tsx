'use client';

import { BAG_TYPES, type BagTypeId, type EcoFriendlyBagsFieldErrors, type EcoFriendlyBagsInput, type EcoFriendlyBagsResult } from './types';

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
  input: EcoFriendlyBagsInput;
  errors: EcoFriendlyBagsFieldErrors;
  result: EcoFriendlyBagsResult | null;
  onChange: (input: EcoFriendlyBagsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function EcoFriendlyBagsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<EcoFriendlyBagsInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>What type of bag do you use?</legend>
          <div className="flex flex-col gap-2 text-sm text-accent">
            {BAG_TYPES.map((b) => (
              <label key={b.id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="efb-type"
                  checked={input.bagTypeId === b.id}
                  onChange={() => set({ bagTypeId: b.id as BagTypeId })}
                />
                {b.name}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label className={labelClass} htmlFor="efb-reuse">
            Number of times reused
          </label>
          <div className={shellClass}>
            <input
              id="efb-reuse"
              className={inputClass}
              inputMode="decimal"
              value={input.reuseTimes}
              onChange={(e) => set({ reuseTimes: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="efb-thrown">
            Bags thrown away every week
          </label>
          <div className={shellClass}>
            <input
              id="efb-thrown"
              className={inputClass}
              inputMode="decimal"
              value={input.thrownPerWeek}
              onChange={(e) => set({ thrownPerWeek: e.target.value })}
            />
          </div>
        </div>
      </div>

      {result ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">
            Equivalent uses for similar carbon footprint
          </p>
          {result.equivalences.map((e) => (
            <div key={e.id}>
              <p className={labelClass}>{e.name}</p>
              <div className={readClass}>{e.usesForEquivalentFootprint}</div>
            </div>
          ))}
          <div>
            <p className={labelClass}>Bags discarded per year</p>
            <div className={readClass}>{result.bagsPerYear}</div>
          </div>
          <p className="text-sm text-accent">{result.interpretation}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : null}

      <FieldError message={errors.form} />
    </div>
  );
}
