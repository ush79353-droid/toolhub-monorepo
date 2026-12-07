'use client';

import type {
  RoadBaseFieldErrors,
  RoadBaseInput,
  RoadBasePriceBasis,
  RoadBaseResult,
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
  input: RoadBaseInput;
  errors: RoadBaseFieldErrors;
  result: RoadBaseResult | null;
  onChange: (input: RoadBaseInput) => void;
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
      <label className={labelClass} htmlFor={`rb-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rb-${id}`}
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

export function RoadBaseForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RoadBaseInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni road base: area L×W, volume×depth, tonnes = V×ρ/1000, then
        compression %. Cost uses either PKR/t or PKR/m³.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Coverage</p>
        <Field
          id="L"
          label="Road length"
          unit="m"
          value={input.lengthM}
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Field
          id="W"
          label="Road width"
          unit="m"
          value={input.widthM}
          error={errors.widthM}
          onChange={(widthM) => set({ widthM })}
        />
        <Field
          id="d"
          label="Road depth"
          unit="cm"
          value={input.depthCm}
          error={errors.depthCm}
          onChange={(depthCm) => set({ depthCm })}
        />
        <div>
          <p className={labelClass}>Road area</p>
          <div className={readClass}>
            <span>{result ? result.areaM2.toFixed(3) : '—'}</span>
            <span className="text-xs text-muted-foreground">m²</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Road base volume</p>
          <div className={readClass}>
            <span>{result ? result.volumeM3.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">m³</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Cost</p>
        <Field
          id="dens"
          label="Gravel density"
          unit="kg/m³"
          value={input.densityKgM3}
          error={errors.densityKgM3}
          onChange={(densityKgM3) => set({ densityKgM3 })}
        />
        <div>
          <p className={labelClass}>Estimated amount of gravel</p>
          <div className={readClass}>
            <span>{result ? result.estimatedTonnes.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">t</span>
          </div>
        </div>
        <Field
          id="comp"
          label="% compression"
          unit="%"
          value={input.compressionPct}
          error={errors.compressionPct}
          onChange={(compressionPct) => set({ compressionPct })}
        />
        <div>
          <p className={labelClass}>Amount + % compression</p>
          <div className={readClass}>
            <span>{result ? result.compressedTonnes.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">t</span>
          </div>
        </div>

        <fieldset>
          <legend className={labelClass}>Price basis</legend>
          <div className="mb-3 flex gap-4">
            {(
              [
                ['ton', 'Price per ton'],
                ['volume', 'Price per volume'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="rb-price"
                  checked={input.priceBasis === value}
                  onChange={() =>
                    set({ priceBasis: value as RoadBasePriceBasis })
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.priceBasis === 'ton' ? (
          <Field
            id="pton"
            label="Price per ton"
            unit="PKR/t"
            value={input.pricePerTon}
            error={errors.pricePerTon}
            onChange={(pricePerTon) => set({ pricePerTon })}
          />
        ) : (
          <Field
            id="pvol"
            label="Price per volume"
            unit="PKR/m³"
            value={input.pricePerM3}
            error={errors.pricePerM3}
            onChange={(pricePerM3) => set({ pricePerM3 })}
          />
        )}
        <div>
          <p className={labelClass}>Total cost</p>
          <div className={readClass}>
            <span>
              {result?.totalCostPkr == null
                ? '—'
                : result.totalCostPkr.toFixed(2)}
            </span>
            <span className="text-xs text-muted-foreground">PKR</span>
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
