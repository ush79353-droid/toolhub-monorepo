'use client';

import type {
  AsFedNutrients,
  DryMatterFieldErrors,
  DryMatterInput,
  DryMatterMode,
  DryMatterNutrientResult,
  DryMatterResult,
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
const radioRowClass = 'flex flex-wrap gap-3 text-sm text-accent';

interface Props {
  input: DryMatterInput;
  errors: DryMatterFieldErrors;
  result: DryMatterResult | null;
  onChange: (input: DryMatterInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function NutrientInputs({
  title,
  values,
  onChange,
  errors,
  suffix,
}: {
  title: string;
  values: AsFedNutrients;
  onChange: (next: AsFedNutrients) => void;
  errors: DryMatterFieldErrors;
  suffix: '' | '2';
}) {
  const set = (key: keyof AsFedNutrients, raw: string) =>
    onChange({ ...values, [key]: raw });
  const err = (base: string) =>
    errors[(suffix ? `${base}${suffix}` : base) as keyof DryMatterFieldErrors];

  return (
    <div className={sectionClass}>
      <p className="text-[13px] font-semibold text-accent">{title}</p>
      {(
        [
          ['proteinPct', 'Protein', 'proteinPct'],
          ['fatPct', 'Fat', 'fatPct'],
          ['fiberPct', 'Fiber', 'fiberPct'],
          ['moisturePct', 'Moisture', 'moisturePct'],
        ] as const
      ).map(([key, label]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`dm-${suffix}-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`dm-${suffix}-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={values[key]}
              onChange={(e) => set(key, e.target.value)}
              aria-invalid={Boolean(err(key))}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              %
            </span>
          </div>
          <FieldError message={err(key)} />
        </div>
      ))}
    </div>
  );
}

function DmResults({
  title,
  data,
}: {
  title: string;
  data: DryMatterNutrientResult;
}) {
  return (
    <div className={sectionClass}>
      <p className="text-[13px] font-semibold text-accent">{title}</p>
      <div>
        <p className={labelClass}>Others (as-fed, computed)</p>
        <div className={readClass}>{data.othersAsFedPct.toFixed(2)} %</div>
      </div>
      {(
        [
          ['Protein (DM)', data.proteinDmPct],
          ['Fat (DM)', data.fatDmPct],
          ['Fiber (DM)', data.fiberDmPct],
          ['Others (DM)', data.othersDmPct],
          ['Final DM total', data.finalTotalDmPct],
        ] as const
      ).map(([label, value]) => (
        <div key={label}>
          <p className={labelClass}>{label}</p>
          <div className={readClass}>{value.toFixed(2)} %</div>
        </div>
      ))}
    </div>
  );
}

export function DryMatterForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <fieldset className={sectionClass}>
        <legend className={labelClass}>I want to…</legend>
        <div className={radioRowClass}>
          {(
            [
              ['check', 'check a product'],
              ['compare', 'compare 2 products'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="dm-mode"
                checked={input.mode === value}
                onChange={() =>
                  onChange({ ...input, mode: value as DryMatterMode })
                }
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <NutrientInputs
        title="Guaranteed analysis – Product 1"
        values={input.product1}
        onChange={(product1) => onChange({ ...input, product1 })}
        errors={errors}
        suffix=""
      />

      {input.mode === 'compare' ? (
        <NutrientInputs
          title="Guaranteed analysis – Product 2"
          values={input.product2}
          onChange={(product2) => onChange({ ...input, product2 })}
          errors={errors}
          suffix="2"
        />
      ) : null}

      {result ? (
        <>
          <DmResults title="Dry matter – Product 1" data={result.product1} />
          {result.product2 ? (
            <DmResults title="Dry matter – Product 2" data={result.product2} />
          ) : null}
        </>
      ) : null}
    </div>
  );
}
