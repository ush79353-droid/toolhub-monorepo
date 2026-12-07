'use client';

import type {
  PoolFieldErrors,
  PoolInput,
  PoolResult,
  PoolShape,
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
  input: PoolInput;
  errors: PoolFieldErrors;
  result: PoolResult | null;
  onChange: (input: PoolInput) => void;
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
      <label className={labelClass} htmlFor={`pool-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`pool-${id}`}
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

export function PoolForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PoolInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni pool fill: average depth (d₁+d₂)/2. Rectangle L×W; oval πLW/4.
        Volume reported in litres.
      </p>

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">Pool shape</legend>
        <div className="flex gap-4">
          {(
            [
              ['rectangle', 'Rectangle'],
              ['oval', 'Oval'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="pool-shape"
                checked={input.shape === value}
                onChange={() => set({ shape: value as PoolShape })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Dimensions</p>
        <Field
          id="L"
          label="Length"
          unit="m"
          value={input.lengthM}
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Field
          id="W"
          label="Width"
          unit="m"
          value={input.widthM}
          error={errors.widthM}
          onChange={(widthM) => set({ widthM })}
        />
        <Field
          id="d1"
          label="Depth 1"
          unit="m"
          value={input.depth1M}
          error={errors.depth1M}
          onChange={(depth1M) => set({ depth1M })}
        />
        <Field
          id="d2"
          label="Depth 2"
          unit="m"
          value={input.depth2M}
          error={errors.depth2M}
          onChange={(depth2M) => set({ depth2M })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Volume</p>
        <div>
          <p className={labelClass}>Pool volume</p>
          <div className={readClass}>
            <span>{result ? result.volumeL.toFixed(2) : '—'}</span>
            <span className="text-xs text-muted-foreground">L</span>
          </div>
        </div>
      </div>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Water cost
        </summary>
        <div className="mt-3 space-y-3">
          <Field
            id="price"
            label="Price per litre"
            unit="/L"
            value={input.waterPricePerL}
            error={errors.waterPricePerL}
            onChange={(waterPricePerL) => set({ waterPricePerL })}
          />
          <div>
            <p className={labelClass}>Water cost</p>
            <div className={readClass}>
              <span>
                {result?.waterCost == null ? '—' : result.waterCost.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </details>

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
