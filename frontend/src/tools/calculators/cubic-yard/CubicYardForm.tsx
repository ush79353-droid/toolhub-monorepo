'use client';

import { YARD_SHAPES } from './calculation';
import type {
  CubicYardFieldErrors,
  CubicYardInput,
  CubicYardResult,
  YardShape,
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
  input: CubicYardInput;
  errors: CubicYardFieldErrors;
  result: CubicYardResult | null;
  onChange: (input: CubicYardInput) => void;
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
      <label className={labelClass} htmlFor={`cy-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`cy-${id}`}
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

export function CubicYardForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<CubicYardInput>) =>
    onChange({ ...input, ...patch });
  const shape = input.shape;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Yardage from common solid shapes (ft → cu yd ÷ 27) with optional PKR
        material cost.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Shape and dimensions
        </h3>
        <label className={labelClass} htmlFor="cy-shape">
          Shape
        </label>
        <select
          id="cy-shape"
          className={selectClass}
          value={shape}
          onChange={(e) => set({ shape: e.target.value as YardShape })}
        >
          {(Object.keys(YARD_SHAPES) as YardShape[]).map((id) => (
            <option key={id} value={id}>
              {YARD_SHAPES[id]}
            </option>
          ))}
        </select>

        {['box', 'cube', 'pyramid', 'rectangular_tube'].includes(shape) ? (
          <Field
            id="l"
            label={shape === 'cube' ? 'Side' : 'Length'}
            unit="ft"
            value={input.lengthFt}
            error={errors.lengthFt}
            onChange={(lengthFt) => set({ lengthFt })}
          />
        ) : null}
        {['box', 'pyramid', 'rectangular_tube'].includes(shape) ? (
          <Field
            id="w"
            label="Width"
            unit="ft"
            value={input.widthFt}
            error={errors.widthFt}
            onChange={(widthFt) => set({ widthFt })}
          />
        ) : null}
        {['cylinder', 'cone', 'hemisphere', 'hollow_cylinder'].includes(
          shape,
        ) ? (
          <Field
            id="r"
            label={shape === 'hollow_cylinder' ? 'Outer radius' : 'Radius'}
            unit="ft"
            value={input.radiusFt}
            error={errors.radiusFt}
            onChange={(radiusFt) => set({ radiusFt })}
          />
        ) : null}
        {shape === 'hollow_cylinder' ? (
          <Field
            id="ir"
            label="Inner radius"
            unit="ft"
            value={input.innerRadiusFt}
            error={errors.innerRadiusFt}
            onChange={(innerRadiusFt) => set({ innerRadiusFt })}
          />
        ) : null}
        {shape === 'rectangular_tube' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              id="il"
              label="Inner length"
              unit="ft"
              value={input.innerLengthFt}
              error={errors.innerLengthFt}
              onChange={(innerLengthFt) => set({ innerLengthFt })}
            />
            <Field
              id="iw"
              label="Inner width"
              unit="ft"
              value={input.innerWidthFt}
              error={errors.innerWidthFt}
              onChange={(innerWidthFt) => set({ innerWidthFt })}
            />
          </div>
        ) : null}
        {[
          'box',
          'cylinder',
          'cone',
          'pyramid',
          'rectangular_tube',
          'hollow_cylinder',
        ].includes(shape) ? (
          <Field
            id="h"
            label="Depth / height"
            unit="ft"
            value={input.heightFt}
            error={errors.heightFt}
            onChange={(heightFt) => set({ heightFt })}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Yardage</h3>
        {result ? (
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">Volume</span>
            <span className="text-sm font-semibold tabular-nums text-accent">
              {result.volumeYd3}
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                cu yd
              </span>
            </span>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter dimensions to see yardage.
          </p>
        )}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Cost calculation</h3>
        <Field
          id="p"
          label="Material price per unit"
          unit="PKR/cu yd"
          value={input.pricePerYd3Pkr}
          error={errors.pricePerYd3Pkr}
          onChange={(pricePerYd3Pkr) => set({ pricePerYd3Pkr })}
        />
        {result?.totalPricePkr != null ? (
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">Total price</span>
            <span className="text-sm font-semibold tabular-nums text-accent">
              {result.totalPricePkr}
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                PKR
              </span>
            </span>
          </div>
        ) : null}
        {result ? (
          <p className="text-xs text-muted-foreground">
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
