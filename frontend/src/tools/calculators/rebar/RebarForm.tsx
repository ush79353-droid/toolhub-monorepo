'use client';

import type { RebarFieldErrors, RebarInput, RebarResult } from './types';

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
  input: RebarInput;
  errors: RebarFieldErrors;
  result: RebarResult | null;
  onChange: (input: RebarInput) => void;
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
      <label className={labelClass} htmlFor={`rebar-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rebar-${id}`}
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

export function RebarForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RebarInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Orthogonal slab mesh takeoff from spacing and edge cover. PKR prices
        are denomination labels only — not FX conversion.
      </p>

      <p className="text-[13px] font-semibold text-accent">Slab dimensions</p>
      <Field
        id="lengthM"
        label="Length"
        unit="m"
        value={input.lengthM}
        error={errors.lengthM}
        onChange={(lengthM) => set({ lengthM })}
      />
      <Field
        id="widthM"
        label="Width"
        unit="m"
        value={input.widthM}
        error={errors.widthM}
        onChange={(widthM) => set({ widthM })}
      />

      <p className="text-[13px] font-semibold text-accent">Spacings</p>
      <Field
        id="spacingCm"
        label="Rebar spacing"
        unit="cm"
        value={input.spacingCm}
        error={errors.spacingCm}
        onChange={(spacingCm) => set({ spacingCm })}
      />
      <Field
        id="edgeCm"
        label="Edge grid spacing"
        unit="cm"
        value={input.edgeCm}
        error={errors.edgeCm}
        onChange={(edgeCm) => set({ edgeCm })}
      />

      <p className="text-[13px] font-semibold text-accent">At the supplier</p>
      <Field
        id="pricePerMPkr"
        label="Rebar price"
        unit="PKR/m"
        value={input.pricePerMPkr}
        error={errors.pricePerMPkr}
        onChange={(pricePerMPkr) => set({ pricePerMPkr })}
      />
      <Field
        id="stockLengthM"
        label="Length of a single rebar"
        unit="m"
        value={input.stockLengthM}
        error={errors.stockLengthM}
        onChange={(stockLengthM) => set({ stockLengthM })}
      />
      <Field
        id="priceEachPkr"
        label="Price of a single rebar"
        unit="PKR"
        value={input.priceEachPkr}
        error={errors.priceEachPkr}
        onChange={(priceEachPkr) => set({ priceEachPkr })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Grid length</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.gridLengthM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Grid width</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.gridWidthM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total rebar length</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.totalLengthM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground"># of rebar pieces</span>
          <span className="tabular-nums text-accent">
            {result ? result.pieces : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost of rebar</span>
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
