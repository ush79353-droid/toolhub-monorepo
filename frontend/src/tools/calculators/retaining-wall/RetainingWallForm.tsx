'use client';

import type {
  RetainingWallFieldErrors,
  RetainingWallInput,
  RetainingWallResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: RetainingWallInput;
  errors: RetainingWallFieldErrors;
  result: RetainingWallResult | null;
  onChange: (input: RetainingWallInput) => void;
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
      <label className={labelClass} htmlFor={`rw-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rw-${id}`}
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

export function RetainingWallForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RetainingWallInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Block count with optional cap row, gravel backfill (ρ = 1346 kg/m³),
        and optional PKR costs. Not structural design.
      </p>

      <div>
        <p className={labelClass}>Will there be a cap row?</p>
        <div className="flex gap-4 text-[13px] text-accent">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="rw-cap"
              checked={input.capRow === 'yes'}
              onChange={() => set({ capRow: 'yes' })}
            />
            Yes
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="rw-cap"
              checked={input.capRow === 'no'}
              onChange={() => set({ capRow: 'no' })}
            />
            No
          </label>
        </div>
      </div>

      <p className="text-[13px] font-semibold text-accent">Wall dimensions</p>
      <Field
        id="wallHeightM"
        label="Height"
        unit="m"
        value={input.wallHeightM}
        error={errors.wallHeightM}
        onChange={(wallHeightM) => set({ wallHeightM })}
      />
      <Field
        id="wallLengthM"
        label="Length"
        unit="m"
        value={input.wallLengthM}
        error={errors.wallLengthM}
        onChange={(wallLengthM) => set({ wallLengthM })}
      />

      <p className="text-[13px] font-semibold text-accent">Block dimensions</p>
      <Field
        id="blockHeightCm"
        label="Block height"
        unit="cm"
        value={input.blockHeightCm}
        error={errors.blockHeightCm}
        onChange={(blockHeightCm) => set({ blockHeightCm })}
      />
      <Field
        id="blockLengthCm"
        label="Block length"
        unit="cm"
        value={input.blockLengthCm}
        error={errors.blockLengthCm}
        onChange={(blockLengthCm) => set({ blockLengthCm })}
      />

      <p className="text-[13px] font-semibold text-accent">Gravel for backfill</p>
      <Field
        id="backfillThicknessCm"
        label="Backfill area thickness"
        unit="cm"
        value={input.backfillThicknessCm}
        error={errors.backfillThicknessCm}
        onChange={(backfillThicknessCm) => set({ backfillThicknessCm })}
      />
      <Field
        id="backfillLengthM"
        label="Backfill area length"
        unit="m"
        value={input.backfillLengthM}
        error={errors.backfillLengthM}
        onChange={(backfillLengthM) => set({ backfillLengthM })}
      />
      <Field
        id="backfillHeightM"
        label="Backfill area height"
        unit="m"
        value={input.backfillHeightM}
        error={errors.backfillHeightM}
        onChange={(backfillHeightM) => set({ backfillHeightM })}
      />

      <p className="text-[13px] font-semibold text-accent">Costs (optional)</p>
      <Field
        id="wallBlockPricePkr"
        label="Single wall block price"
        unit="PKR"
        value={input.wallBlockPricePkr}
        error={errors.wallBlockPricePkr}
        onChange={(wallBlockPricePkr) => set({ wallBlockPricePkr })}
      />
      {input.capRow === 'yes' ? (
        <Field
          id="capBlockPricePkr"
          label="Single cap block price"
          unit="PKR"
          value={input.capBlockPricePkr}
          error={errors.capBlockPricePkr}
          onChange={(capBlockPricePkr) => set({ capBlockPricePkr })}
        />
      ) : null}
      <Field
        id="gravelPricePerKgPkr"
        label="Gravel price"
        unit="PKR/kg"
        value={input.gravelPricePerKgPkr}
        error={errors.gravelPricePerKgPkr}
        onChange={(gravelPricePerKgPkr) => set({ gravelPricePerKgPkr })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Wall blocks</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.wallBlocks : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Cap blocks</span>
          <span className="tabular-nums text-accent">
            {result ? result.capBlocks : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Backfill volume</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.backfillVolumeM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Backfill weight</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.backfillWeightKg} kg` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total expenses</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.totalCostPkr} PKR` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
