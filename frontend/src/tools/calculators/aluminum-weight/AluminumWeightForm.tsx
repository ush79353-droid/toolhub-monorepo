'use client';

import {
  ALLOY_DENSITY_KG_M3,
  ALLOY_LABELS,
  SHAPE_LABELS,
} from './calculation';
import { fieldsForShape } from './validation';
import type {
  AlloyId,
  AluminumWeightFieldErrors,
  AluminumWeightInput,
  AluminumWeightResult,
  LengthUnit,
  MassUnit,
  ShapeId,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'h-11 w-[5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: AluminumWeightInput;
  errors: AluminumWeightFieldErrors;
  result: AluminumWeightResult | null;
  onChange: (input: AluminumWeightInput) => void;
}

export function AluminumWeightForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AluminumWeightInput>) =>
    onChange({ ...input, ...patch });
  const fields = fieldsForShape(input.shape);

  const dim = (
    id: string,
    label: string,
    value: string,
    key: keyof AluminumWeightInput,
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
            onChange={(e) => set({ [key]: e.target.value } as Partial<AluminumWeightInput>)}
            aria-invalid={Boolean(error)}
            autoComplete="off"
          />
        </div>
        <select
          className={unitClass}
          value={input.lengthUnit}
          aria-label={`${label} unit`}
          onChange={(e) => set({ lengthUnit: e.target.value as LengthUnit })}
        >
          <option value="m">m</option>
          <option value="cm">cm</option>
          <option value="mm">mm</option>
          <option value="ft">ft</option>
          <option value="in">in</option>
        </select>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Weight = alloy density × shape volume × pieces. Average aluminum density
        is 2,700 kg/m³. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="al-alloy">
          Alloy
        </label>
        <select
          id="al-alloy"
          className={selectClass}
          value={input.alloy}
          onChange={(e) => set({ alloy: e.target.value as AlloyId })}
        >
          {(Object.keys(ALLOY_LABELS) as AlloyId[]).map((id) => (
            <option key={id} value={id}>
              {ALLOY_LABELS[id]} ({ALLOY_DENSITY_KG_M3[id]} kg/m³)
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="al-shape">
          Shape
        </label>
        <select
          id="al-shape"
          className={selectClass}
          value={input.shape}
          onChange={(e) => set({ shape: e.target.value as ShapeId })}
        >
          {(Object.keys(SHAPE_LABELS) as ShapeId[]).map((id) => (
            <option key={id} value={id}>
              {SHAPE_LABELS[id]}
            </option>
          ))}
        </select>
      </div>

      {fields.length
        ? dim('al-length', 'Length', input.length, 'length', errors.length)
        : null}
      {fields.width
        ? dim('al-width', 'Width', input.width, 'width', errors.width)
        : null}
      {fields.thickness
        ? dim(
            'al-thickness',
            'Thickness',
            input.thickness,
            'thickness',
            errors.thickness,
          )
        : null}
      {fields.diameter
        ? dim(
            'al-diameter',
            input.shape === 'hexagonal' ? 'Flat-to-flat width' : 'Diameter',
            input.diameter,
            'diameter',
            errors.diameter,
          )
        : null}
      {fields.outerDiameter
        ? dim(
            'al-od',
            'Outer diameter',
            input.outerDiameter,
            'outerDiameter',
            errors.outerDiameter,
          )
        : null}
      {fields.wallThickness
        ? dim(
            'al-wall',
            'Wall thickness',
            input.wallThickness,
            'wallThickness',
            errors.wallThickness,
          )
        : null}

      <div>
        <label className={labelClass} htmlFor="al-pieces">
          Number of pieces
        </label>
        <div className={shellClass}>
          <input
            id="al-pieces"
            className={inputClass}
            inputMode="numeric"
            value={input.pieces}
            onChange={(e) => set({ pieces: e.target.value })}
            aria-invalid={Boolean(errors.pieces)}
            autoComplete="off"
          />
        </div>
        {errors.pieces ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pieces}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="al-mass-unit">
          Weight unit
        </label>
        <select
          id="al-mass-unit"
          className={selectClass}
          value={input.massUnit}
          onChange={(e) => set({ massUnit: e.target.value as MassUnit })}
        >
          <option value="kg">kg</option>
          <option value="lb">lb</option>
        </select>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Total weight
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result.formattedWeight}
          </p>
          <p className="mt-2 text-center text-sm text-accent">
            {result.interpretation}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter dimensions and piece count to estimate weight.
        </p>
      )}
    </div>
  );
}
