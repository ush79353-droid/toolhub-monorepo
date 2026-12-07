'use client';

import type { SealantFieldErrors, SealantInput, SealantResult } from './types';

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
  input: SealantInput;
  errors: SealantFieldErrors;
  result: SealantResult | null;
  onChange: (input: SealantInput) => void;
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
      <label className={labelClass} htmlFor={`seal-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`seal-${id}`}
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

export function SealantForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SealantInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Joint sealant volume with Omni waste factor and cartridge count.
        Educational only.
      </p>

      <Field
        id="lengthM"
        label="Seal length"
        unit="m"
        value={input.lengthM}
        error={errors.lengthM}
        onChange={(lengthM) => set({ lengthM })}
      />
      <Field
        id="widthMm"
        label="Joint width"
        unit="mm"
        value={input.widthMm}
        error={errors.widthMm}
        onChange={(widthMm) => set({ widthMm })}
      />
      <Field
        id="depthMm"
        label="Joint depth"
        unit="mm"
        value={input.depthMm}
        error={errors.depthMm}
        onChange={(depthMm) => set({ depthMm })}
      />
      <Field
        id="wastePct"
        label="Wastage"
        unit="%"
        value={input.wastePct}
        error={errors.wastePct}
        onChange={(wastePct) => set({ wastePct })}
      />
      <Field
        id="packageMl"
        label="Package size"
        unit="mL"
        value={input.packageMl}
        error={errors.packageMl}
        onChange={(packageMl) => set({ packageMl })}
      />
      <Field
        id="pricePerPackagePkr"
        label="Price per package"
        unit="PKR"
        value={input.pricePerPackagePkr}
        error={errors.pricePerPackagePkr}
        onChange={(pricePerPackagePkr) => set({ pricePerPackagePkr })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Volume needed</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.volumeMl} mL` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Actual volume needed</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.actualVolumeMl} mL` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Packages</span>
          <span className="tabular-nums text-accent">
            {result ? result.packages : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost</span>
          <span className="tabular-nums text-accent">
            {result?.totalCostPkr != null ? `${result.totalCostPkr} PKR` : '—'}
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
