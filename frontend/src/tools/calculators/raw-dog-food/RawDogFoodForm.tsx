'use client';

import {
  DEFAULT_MIX,
  type RawDogFoodFieldErrors,
  type RawDogFoodInput,
  type RawDogFoodResult,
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
const radioRow = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: RawDogFoodInput;
  errors: RawDogFoodFieldErrors;
  result: RawDogFoodResult | null;
  onChange: (input: RawDogFoodInput) => void;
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
  unit,
  error,
  disabled,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
  disabled?: boolean;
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
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
        />
        {unit ? (
          <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function RawDogFoodForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RawDogFoodInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Life stage</legend>
          <div className={radioRow}>
            {(
              [
                ['adult', 'Adult'],
                ['puppy', 'Puppy'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="lifeStage"
                  checked={input.lifeStage === value}
                  onChange={() => set({ lifeStage: value })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        {input.lifeStage === 'puppy' ? (
          <Num
            id="rdf-age"
            label="Age"
            value={input.ageMonths}
            unit="months"
            error={errors.ageMonths}
            onChange={(ageMonths) => set({ ageMonths })}
          />
        ) : null}
        <Num
          id="rdf-wt"
          label="Body weight"
          value={input.bodyWeightKg}
          unit="kg"
          error={errors.bodyWeightKg}
          onChange={(bodyWeightKg) => set({ bodyWeightKg })}
        />
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Daily raw food</p>
          <div className={readClass}>
            {result ? `${result.dailyFoodKg} kg` : '—'}
          </div>
        </div>
      </div>

      <details className="rounded-xl border border-border bg-muted/15 p-3 sm:p-4">
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Raw food composition
        </summary>
        <div className="mt-3 space-y-3">
          <label className="inline-flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.customMix}
              onChange={(e) => {
                if (!e.target.checked) {
                  set({ customMix: false, ...DEFAULT_MIX });
                } else {
                  set({ customMix: true });
                }
              }}
            />
            Change raw food composition
          </label>
          {(
            [
              ['muscle', 'Muscle'],
              ['bone', 'Bone'],
              ['liver', 'Liver'],
              ['organ', 'Other organ'],
              ['veggie', 'Vegetables'],
              ['seeds', 'Seeds'],
              ['fruits', 'Fruits'],
            ] as const
          ).map(([key, label]) => (
            <Num
              key={key}
              id={`rdf-${key}`}
              label={label}
              value={input[key]}
              unit="fraction"
              disabled={!input.customMix}
              onChange={(v) => set({ [key]: v, customMix: true })}
            />
          ))}
          {result ? (
            <div className="space-y-2 text-sm text-accent">
              <p>Muscle: {result.muscleKg} kg</p>
              <p>Bone: {result.boneKg} kg</p>
              <p>Liver: {result.liverKg} kg</p>
              <p>Other organ: {result.organKg} kg</p>
              <p>Vegetables: {result.veggieKg} kg</p>
              <p>Seeds: {result.seedsKg} kg</p>
              <p>Fruits: {result.fruitsKg} kg</p>
            </div>
          ) : null}
        </div>
      </details>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
