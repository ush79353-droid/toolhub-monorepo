'use client';

import type {
  PoolShape,
  PoolType,
  RoundPoolVolumeFieldErrors,
  RoundPoolVolumeInput,
  RoundPoolVolumeResult,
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
  input: RoundPoolVolumeInput;
  errors: RoundPoolVolumeFieldErrors;
  result: RoundPoolVolumeResult | null;
  onChange: (input: RoundPoolVolumeInput) => void;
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
      <label className={labelClass} htmlFor={`rpv-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rpv-${id}`}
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

export function RoundPoolVolumeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<RoundPoolVolumeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni round/oval pool fill. Above-ground uses one depth; in-ground
        averages two. Volume in litres.
      </p>

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">Pool type</legend>
        <div className="flex gap-4">
          {(
            [
              ['aboveGround', 'Above ground'],
              ['inGround', 'In-ground'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="rpv-type"
                checked={input.poolType === value}
                onChange={() => set({ poolType: value as PoolType })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">Pool shape</legend>
        <div className="flex gap-4">
          {(
            [
              ['round', 'Round (circle)'],
              ['oval', 'Oval'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="rpv-shape"
                checked={input.shape === value}
                onChange={() => set({ shape: value as PoolShape })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Pool dimensions</p>
        <Field
          id="diam"
          label={input.shape === 'oval' ? 'Diameter (length)' : 'Diameter'}
          unit="m"
          value={input.diameterM}
          error={errors.diameterM}
          onChange={(diameterM) => set({ diameterM })}
        />
        {input.shape === 'oval' ? (
          <Field
            id="w"
            label="Width"
            unit="m"
            value={input.widthM}
            error={errors.widthM}
            onChange={(widthM) => set({ widthM })}
          />
        ) : null}
        {input.poolType === 'aboveGround' ? (
          <Field
            id="depth"
            label="Depth"
            unit="m"
            value={input.depthM}
            error={errors.depthM}
            onChange={(depthM) => set({ depthM })}
          />
        ) : (
          <>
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
          </>
        )}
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
