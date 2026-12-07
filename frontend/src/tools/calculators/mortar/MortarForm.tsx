'use client';

import {
  DEFAULT_BLOCK_YIELD,
  DEFAULT_BRICK_YIELD,
  type MortarFieldErrors,
  type MortarInput,
  type MortarResult,
  type MortarUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: MortarInput;
  errors: MortarFieldErrors;
  result: MortarResult | null;
  onChange: (input: MortarInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`mortar-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`mortar-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function MortarForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<MortarInput>) =>
    onChange({ ...input, ...patch });

  const setUnit = (unit: MortarUnit) => {
    const nextYield =
      unit === 'bricks'
        ? input.yieldPerBag === DEFAULT_BLOCK_YIELD
          ? DEFAULT_BRICK_YIELD
          : input.yieldPerBag
        : input.yieldPerBag === DEFAULT_BRICK_YIELD
          ? DEFAULT_BLOCK_YIELD
          : input.yieldPerBag;
    set({ unit, yieldPerBag: nextYield });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni mortar bags = ceil(count ÷ yield). Brick default yield 40; block
        mode defaults to 12. Round up whole bags; consider ~10% extra.
      </p>

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">
          Calculate mortar for
        </legend>
        <div className="flex gap-4">
          {(
            [
              ['bricks', 'Bricks'],
              ['blocks', 'Blocks'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="mortar-unit"
                checked={input.unit === value}
                onChange={() => setUnit(value)}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Number of bags calculation
        </p>
        <Field
          id="count"
          label={input.unit === 'bricks' ? 'Number of bricks' : 'Number of blocks'}
          unit="—"
          value={input.count}
          error={errors.count}
          onChange={(count) => set({ count })}
        />
        <Field
          id="yield"
          label="Yield of one mortar bag"
          unit={input.unit}
          value={input.yieldPerBag}
          error={errors.yieldPerBag}
          onChange={(yieldPerBag) => set({ yieldPerBag })}
        />
        <div>
          <p className={labelClass}>Mortar bags</p>
          <div className={readClass}>
            <span>{result ? String(result.bags) : '—'}</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Weight calculation</p>
        <Field
          id="w"
          label="Single bag's weight"
          unit="kg"
          value={input.bagWeightKg}
          error={errors.bagWeightKg}
          onChange={(bagWeightKg) => set({ bagWeightKg })}
        />
        <div>
          <p className={labelClass}>Total weight</p>
          <div className={readClass}>
            <span>
              {result?.totalWeightKg == null
                ? '—'
                : result.totalWeightKg.toFixed(2)}
            </span>
            <span className="text-xs text-muted-foreground">kg</span>
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
