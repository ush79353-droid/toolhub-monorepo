'use client';

import type {
  PlantPopulationFieldErrors,
  PlantPopulationInput,
  PlantPopulationResult,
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

interface Props {
  input: PlantPopulationInput;
  errors: PlantPopulationFieldErrors;
  result: PlantPopulationResult | null;
  onChange: (input: PlantPopulationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function PlantPopulationForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PlantPopulationInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Farm field dimensions</h3>
        <Num
          id="pp-l"
          label="Field length"
          value={input.fieldLengthM}
          unit="m"
          error={errors.fieldLengthM}
          onChange={(v) => set({ fieldLengthM: v })}
        />
        <Num
          id="pp-w"
          label="Field width"
          value={input.fieldWidthM}
          unit="m"
          error={errors.fieldWidthM}
          onChange={(v) => set({ fieldWidthM: v })}
        />
        <div>
          <p className={labelClass}>Field area</p>
          <div className={readClass}>
            {result
              ? `${result.fieldAreaHa} ha (${result.fieldAreaM2} m²)`
              : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Planting details</h3>
        <Num
          id="pp-ps"
          label="Plant spacing"
          value={input.plantSpacingCm}
          unit="cm"
          error={errors.plantSpacingCm}
          onChange={(v) => set({ plantSpacingCm: v })}
        />
        <Num
          id="pp-rs"
          label="Row spacing"
          value={input.rowSpacingCm}
          unit="cm"
          error={errors.rowSpacingCm}
          onChange={(v) => set({ rowSpacingCm: v })}
        />
        <Num
          id="pp-ww"
          label="Walkway width"
          value={input.walkwayCm}
          unit="cm"
          error={errors.walkwayCm}
          onChange={(v) => set({ walkwayCm: v })}
        />
        <Num
          id="pp-pps"
          label="Number of plants per stand"
          value={input.plantsPerStand}
          unit="—"
          error={errors.plantsPerStand}
          onChange={(v) => set({ plantsPerStand: v })}
        />
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Plant population</p>
          <div className={readClass}>
            {result ? String(result.plantPopulation) : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Plant population per area</p>
          <div className={readClass}>
            {result ? `${result.plantPopulationPerAcre} /ac` : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
    </div>
  );
}
