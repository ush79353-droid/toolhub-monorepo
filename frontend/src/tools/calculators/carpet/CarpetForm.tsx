'use client';

import type {
  AreaUnit,
  CarpetFieldErrors,
  CarpetInput,
  CarpetResult,
  CarpetShape,
  LengthUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'h-11 w-[5.5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

const SHAPE_LABELS: Record<CarpetShape, string> = {
  rectangle: 'Rectangle',
  circle: 'Circle',
  ellipse: 'Ellipse',
  pentagon: 'Pentagon',
  hexagon: 'Hexagon',
  other: 'Other',
};

interface Props {
  input: CarpetInput;
  errors: CarpetFieldErrors;
  result: CarpetResult | null;
  onChange: (input: CarpetInput) => void;
}

function DimUnitSelect({
  value,
  onChange,
}: {
  value: LengthUnit;
  onChange: (u: LengthUnit) => void;
}) {
  return (
    <select
      className={unitClass}
      value={value}
      aria-label="Dimension unit"
      onChange={(e) => onChange(e.target.value as LengthUnit)}
    >
      <option value="m">m</option>
      <option value="cm">cm</option>
      <option value="mm">mm</option>
      <option value="ft">ft</option>
      <option value="in">in</option>
      <option value="yd">yd</option>
    </select>
  );
}

function AreaUnitSelect({
  value,
  onChange,
  label,
}: {
  value: AreaUnit;
  onChange: (u: AreaUnit) => void;
  label: string;
}) {
  return (
    <select
      className={unitClass}
      value={value}
      aria-label={label}
      onChange={(e) => onChange(e.target.value as AreaUnit)}
    >
      <option value="m2">m²</option>
      <option value="ft2">ft²</option>
      <option value="yd2">yd²</option>
    </select>
  );
}

export function CarpetForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<CarpetInput>) => onChange({ ...input, ...patch });

  const dimField = (
    id: string,
    label: string,
    value: string,
    key: keyof CarpetInput,
    error?: string,
  ) => (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <div className={shellClass}>
          <input
            id={id}
            className={inputClass}
            inputMode="decimal"
            value={value}
            onChange={(e) =>
              set({ [key]: e.target.value } as Partial<CarpetInput>)
            }
            aria-invalid={Boolean(error)}
            autoComplete="off"
          />
        </div>
        <DimUnitSelect
          value={input.dimUnit}
          onChange={(u) => set({ dimUnit: u })}
        />
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate carpet area by shape, then cost from a fixed PKR price per
        area. Educational worksheet — buy extra for seams and waste.
      </p>

      <div>
        <label className={labelClass} htmlFor="carpet-shape">
          Shape
        </label>
        <select
          id="carpet-shape"
          className={selectClass}
          value={input.shape}
          onChange={(e) => set({ shape: e.target.value as CarpetShape })}
        >
          {(Object.keys(SHAPE_LABELS) as CarpetShape[]).map((s) => (
            <option key={s} value={s}>
              {SHAPE_LABELS[s]}
            </option>
          ))}
        </select>
      </div>

      {input.shape === 'rectangle' ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {dimField('carpet-l', 'Length', input.length, 'length', errors.length)}
          {dimField('carpet-w', 'Width', input.width, 'width', errors.width)}
        </div>
      ) : null}
      {input.shape === 'circle'
        ? dimField('carpet-r', 'Radius', input.radius, 'radius', errors.radius)
        : null}
      {input.shape === 'ellipse' ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {dimField('carpet-a', 'Axis A', input.axisA, 'axisA', errors.axisA)}
          {dimField('carpet-b', 'Axis B', input.axisB, 'axisB', errors.axisB)}
        </div>
      ) : null}
      {input.shape === 'pentagon' || input.shape === 'hexagon'
        ? dimField('carpet-side', 'Side length', input.side, 'side', errors.side)
        : null}
      {input.shape === 'other' ? (
        <div>
          <label className={labelClass} htmlFor="carpet-area">
            Carpet area
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="carpet-area"
                className={inputClass}
                inputMode="decimal"
                value={input.areaManual}
                onChange={(e) => set({ areaManual: e.target.value })}
                aria-invalid={Boolean(errors.areaManual)}
                autoComplete="off"
              />
            </div>
            <AreaUnitSelect
              value={input.areaUnit}
              label="Area unit"
              onChange={(u) => set({ areaUnit: u })}
            />
          </div>
          {errors.areaManual ? (
            <p className="mt-1 text-xs text-rose-600">{errors.areaManual}</p>
          ) : null}
        </div>
      ) : (
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Carpet area</span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result
              ? `${result.areaDisplay.toFixed(3)} ${
                  result.areaUnit === 'm2'
                    ? 'm²'
                    : result.areaUnit === 'ft2'
                      ? 'ft²'
                      : 'yd²'
                }`
              : '—'}
          </span>
        </div>
      )}

      {input.shape !== 'other' ? (
        <div>
          <label className={labelClass} htmlFor="carpet-area-unit">
            Area display unit
          </label>
          <AreaUnitSelect
            value={input.areaUnit}
            label="Area display unit"
            onChange={(u) => set({ areaUnit: u })}
          />
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="carpet-price">
          Price per area (PKR)
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="carpet-price"
              className={inputClass}
              inputMode="decimal"
              value={input.pricePerArea}
              onChange={(e) => set({ pricePerArea: e.target.value })}
              aria-invalid={Boolean(errors.pricePerArea)}
              autoComplete="off"
            />
          </div>
          <AreaUnitSelect
            value={input.areaUnit}
            label="Price area unit"
            onChange={(u) => set({ areaUnit: u })}
          />
        </div>
        {errors.pricePerArea ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pricePerArea}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Carpet cost</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result
              ? `PKR ${result.cost.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`
              : '—'}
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
