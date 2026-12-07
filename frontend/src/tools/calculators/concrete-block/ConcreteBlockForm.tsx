'use client';

import {
  PRESET_BLOCKS,
  type ConcreteBlockFieldErrors,
  type ConcreteBlockInput,
  type ConcreteBlockResult,
  type PresetBlockId,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: ConcreteBlockInput;
  errors: ConcreteBlockFieldErrors;
  result: ConcreteBlockResult | null;
  onChange: (input: ConcreteBlockInput) => void;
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
      <label className={labelClass} htmlFor={`cb-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`cb-${id}`}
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

function ResultRow({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-accent">
        {value}
        {unit ? (
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function ConcreteBlockForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ConcreteBlockInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Count CMU/cinder blocks from wall area ÷ block face area (rounded up).
        Mortar bags ≈ blocks ÷ 33.3.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Wall calculations</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="wh"
            label="Wall height"
            unit="m"
            value={input.wallHeightM}
            error={errors.wallHeightM}
            onChange={(wallHeightM) => set({ wallHeightM })}
          />
          <Field
            id="ww"
            label="Wall width"
            unit="m"
            value={input.wallWidthM}
            error={errors.wallWidthM}
            onChange={(wallWidthM) => set({ wallWidthM })}
          />
          <Field
            id="wa"
            label="Wall area"
            unit="m²"
            value={input.wallAreaM2}
            error={errors.wallAreaM2}
            onChange={(wallAreaM2) => set({ wallAreaM2 })}
          />
        </div>
        {result ? (
          <ResultRow
            label="Wall area"
            value={String(result.wallAreaM2)}
            unit="m²"
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Concrete block calculations
        </h3>
        <fieldset className="space-y-2">
          <legend className={labelClass}>Block size</legend>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              checked={input.sizeMode === 'preset'}
              onChange={() => set({ sizeMode: 'preset' })}
            />
            Choose preset block size
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              checked={input.sizeMode === 'custom'}
              onChange={() => set({ sizeMode: 'custom' })}
            />
            Input custom block size
          </label>
        </fieldset>
        {input.sizeMode === 'preset' ? (
          <div>
            <label className={labelClass} htmlFor="cb-preset">
              Preset size
            </label>
            <select
              id="cb-preset"
              className={selectClass}
              value={input.presetId}
              onChange={(e) =>
                set({ presetId: e.target.value as PresetBlockId })
              }
            >
              {(Object.keys(PRESET_BLOCKS) as PresetBlockId[]).map((id) => (
                <option key={id} value={id}>
                  {PRESET_BLOCKS[id].label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              id="bh"
              label="Block height"
              unit="cm"
              value={input.blockHeightCm}
              error={errors.blockHeightCm}
              onChange={(blockHeightCm) => set({ blockHeightCm })}
            />
            <Field
              id="bw"
              label="Block width"
              unit="cm"
              value={input.blockWidthCm}
              error={errors.blockWidthCm}
              onChange={(blockWidthCm) => set({ blockWidthCm })}
            />
          </div>
        )}
        {result ? (
          <ResultRow
            label="Number of blocks needed"
            value={String(result.blocksNeeded)}
          />
        ) : null}

        <button
          type="button"
          className="text-sm font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => set({ showMortar: !input.showMortar })}
        >
          {input.showMortar ? 'Hide' : 'Show'} mortar estimation
        </button>
        {input.showMortar && result ? (
          <ResultRow
            label="Standard mortar bags (~3 / 100 blocks)"
            value={String(result.mortarBags)}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Costs calculations</h3>
        <Field
          id="price"
          label="Single block's price"
          unit="PKR"
          value={input.pricePerBlockPkr}
          error={errors.pricePerBlockPkr}
          onChange={(pricePerBlockPkr) => set({ pricePerBlockPkr })}
        />
        {result?.totalCostPkr != null ? (
          <ResultRow
            label="Total cost"
            value={String(result.totalCostPkr)}
            unit="PKR"
          />
        ) : null}
        {result ? (
          <p className="pt-1 text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
