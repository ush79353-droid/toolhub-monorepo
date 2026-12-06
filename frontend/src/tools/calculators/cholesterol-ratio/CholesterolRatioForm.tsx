'use client';

import { convertSharedUnitDisplay } from './validation';
import type {
  CholesterolRatioFieldErrors,
  CholesterolRatioInput,
  CholesterolRatioResult,
  LipidUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: CholesterolRatioInput;
  errors: CholesterolRatioFieldErrors;
  result: CholesterolRatioResult | null;
  onChange: (input: CholesterolRatioInput) => void;
}

function RatioRow({
  label,
  value,
  band,
}: {
  label: string;
  value: string | null;
  band: string | null;
}) {
  return (
    <div className="rounded-xl border border-border bg-white px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-xl font-semibold tabular-nums text-accent">
        {value ?? '—'}
      </p>
      {band ? (
        <p className="mt-1 text-xs text-muted-foreground">{band}</p>
      ) : null}
    </div>
  );
}

export function CholesterolRatioForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CholesterolRatioInput>) =>
    onChange({ ...input, ...patch });

  const switchUnit = (next: LipidUnit) => {
    onChange(convertSharedUnitDisplay(input, next));
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        TC/HDL, TG/HDL, and LDL/HDL from your lipid panel. Educational ratios —
        not a CVD diagnosis. Conversion factors: cholesterol ÷38.67, TG ÷88.57
        (NCBI NBK83505).
      </p>

      <div>
        <label className={labelClass} htmlFor="chol-ratio-unit">
          Lab units
        </label>
        <select
          id="chol-ratio-unit"
          className={`${selectClass} w-full`}
          value={input.unit}
          onChange={(e) => switchUnit(e.target.value as LipidUnit)}
        >
          <option value="mg/dL">mg/dL</option>
          <option value="mmol/L">mmol/L</option>
        </select>
      </div>

      {(
        [
          ['totalCholesterol', 'Total cholesterol', errors.totalCholesterol],
          ['hdl', 'HDL — High-Density Lipoprotein', errors.hdl],
          ['ldl', 'LDL — Low-Density Lipoprotein', errors.ldl],
          ['triglycerides', 'TG — Triglycerides', errors.triglycerides],
        ] as const
      ).map(([key, label, error]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`chol-ratio-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`chol-ratio-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              aria-invalid={Boolean(error)}
              autoComplete="off"
            />
            <span className="pr-3 text-xs text-muted-foreground">
              {input.unit}
            </span>
          </div>
          {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
        </div>
      ))}

      <label className="flex cursor-pointer items-start gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="mt-1 accent-[var(--accent)]"
          checked={input.showTgHdlInMmol}
          onChange={(e) => set({ showTgHdlInMmol: e.target.checked })}
        />
        <span>Show the above ratio in mmol/L</span>
      </label>
      <p className="-mt-2 text-xs text-muted-foreground">
        Applies to TG/HDL: converts TG and HDL to mmol/L before dividing and
        uses mmol/L interpretation bands. TC/HDL and LDL/HDL stay unchanged.
      </p>

      <div className="space-y-2">
        <RatioRow
          label="Cholesterol / HDL ratio"
          value={result?.formattedTcHdl ?? null}
          band={result?.tcHdlBand ?? null}
        />
        <RatioRow
          label={`Triglycerides / HDL ratio (${result?.tgHdlConvention ?? 'mg/dL'})`}
          value={result?.formattedTgHdl ?? null}
          band={result?.tgHdlBand ?? null}
        />
        <RatioRow
          label="LDL / HDL ratio"
          value={result?.formattedLdlHdl ?? null}
          band={result?.ldlHdlBand ?? null}
        />
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter all four lipid values to see ratios.
          </p>
        )}
        {errors.form ? (
          <p className="text-xs text-rose-600">{errors.form}</p>
        ) : null}
      </div>
    </div>
  );
}
