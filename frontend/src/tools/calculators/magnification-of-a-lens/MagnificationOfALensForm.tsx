'use client';

import { LensRayDiagram } from './LensRayDiagram';
import { formatLengthMm } from './calculation';
import {
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  SIGN_CONVENTION_NOTE,
  type DriveField,
  type LengthUnit,
  type MagnificationLensFieldErrors,
  type MagnificationLensInput,
  type MagnificationLensResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: MagnificationLensInput;
  errors: MagnificationLensFieldErrors;
  result: MagnificationLensResult | null;
  onEdit: (patch: Partial<MagnificationLensInput> & { drive?: DriveField }) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function UnitSelect({
  value,
  onChange,
  label,
}: {
  value: LengthUnit;
  onChange: (u: LengthUnit) => void;
  label: string;
}) {
  return (
    <select
      className={selectClass}
      value={value}
      aria-label={label}
      onChange={(e) => onChange(e.target.value as LengthUnit)}
    >
      {LENGTH_UNITS.map((u) => (
        <option key={u.id} value={u.id}>
          {u.label}
        </option>
      ))}
    </select>
  );
}

export function MagnificationOfALensForm({
  input,
  errors,
  result,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Lens magnification
        </h3>

        <label className={labelClass} htmlFor="ml-f">
          Focal length (f)
        </label>
        <div className="grid grid-cols-[1fr_4.5rem] gap-2">
          <input
            id="ml-f"
            className={inputClass}
            value={input.focalLength}
            onChange={(e) => onEdit({ focalLength: e.target.value })}
            inputMode="decimal"
            placeholder="e.g. 50"
          />
          <UnitSelect
            value={input.focalUnit}
            label="Focal length unit"
            onChange={(focalUnit) => onEdit({ focalUnit })}
          />
        </div>
        <FieldError message={errors.focalLength} />

        <div className="mt-3">
          <label className={labelClass} htmlFor="ml-u">
            Object distance (u)
          </label>
          <div className="grid grid-cols-[1fr_4.5rem] gap-2">
            <input
              id="ml-u"
              className={inputClass}
              value={input.objectDistance}
              onChange={(e) => onEdit({ objectDistance: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 150"
            />
            <UnitSelect
              value={input.objectUnit}
              label="Object distance unit"
              onChange={(objectUnit) => onEdit({ objectUnit })}
            />
          </div>
          <FieldError message={errors.objectDistance} />
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="ml-m">
            Magnification
          </label>
          <input
            id="ml-m"
            className={inputClass}
            value={input.magnification}
            onChange={(e) => onEdit({ magnification: e.target.value })}
            inputMode="decimal"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Signed m (negative = inverted). Editing m drives v from u.
          </p>
          <FieldError message={errors.magnification} />
        </div>

        <details className="mt-3 rounded-lg border border-border bg-white px-3 py-2">
          <summary className="cursor-pointer text-sm font-medium text-accent">
            Further magnification properties
          </summary>
          <p className="mt-2 text-xs text-muted-foreground">
            {SIGN_CONVENTION_NOTE}
          </p>

          <div className="mt-3">
            <label className={labelClass} htmlFor="ml-v">
              Image distance (v)
            </label>
            <div className="grid grid-cols-[1fr_4.5rem] gap-2">
              <input
                id="ml-v"
                className={inputClass}
                value={input.imageDistance}
                onChange={(e) => onEdit({ imageDistance: e.target.value })}
                inputMode="decimal"
              />
              <UnitSelect
                value={input.imageUnit}
                label="Image distance unit"
                onChange={(imageUnit) => onEdit({ imageUnit })}
              />
            </div>
            <FieldError message={errors.imageDistance} />
          </div>

          <div className="mt-3">
            <label className={labelClass} htmlFor="ml-ho">
              Object height (hₒ)
            </label>
            <div className="grid grid-cols-[1fr_4.5rem] gap-2">
              <input
                id="ml-ho"
                className={inputClass}
                value={input.objectHeight}
                onChange={(e) => onEdit({ objectHeight: e.target.value })}
                inputMode="decimal"
              />
              <UnitSelect
                value={input.objectHeightUnit}
                label="Object height unit"
                onChange={(objectHeightUnit) => onEdit({ objectHeightUnit })}
              />
            </div>
            <FieldError message={errors.objectHeight} />
          </div>

          <div className="mt-3">
            <label className={labelClass} htmlFor="ml-hi">
              Image height (hᵢ)
            </label>
            <div className="grid grid-cols-[1fr_4.5rem] gap-2">
              <input
                id="ml-hi"
                className={inputClass}
                value={input.imageHeight}
                onChange={(e) => onEdit({ imageHeight: e.target.value })}
                inputMode="decimal"
              />
              <UnitSelect
                value={input.imageHeightUnit}
                label="Image height unit"
                onChange={(imageHeightUnit) => onEdit({ imageHeightUnit })}
              />
            </div>
            <FieldError message={errors.imageHeight} />
          </div>
        </details>
      </div>

      <div className={`${outClass} space-y-3`}>
        <h3 className="text-[13px] font-semibold text-accent">
          Lens magnification result
        </h3>
        <div>
          <p className="text-xs text-muted-foreground">Signed magnification</p>
          <input
            className={`${resultInputClass} font-semibold`}
            readOnly
            disabled
            value={
              result
                ? String(Number(result.magnification.toPrecision(8)))
                : ''
            }
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">|m| magnitude</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? String(Number(result.magnificationAbs.toPrecision(8)))
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Image distance</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? formatLengthMm(
                      result.imageDistanceMm,
                      input.focalUnit,
                    )
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Orientation</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result?.orientation ?? ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Image type</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result?.imageType ?? ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Size class</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result?.sizeClass ?? ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Image height</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result?.imageHeightMm != null
                  ? formatLengthMm(result.imageHeightMm, input.focalUnit)
                  : ''
              }
            />
          </div>
        </div>
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
        {result ? (
          <p className="text-xs text-muted-foreground">Method: {result.method}</p>
        ) : null}
      </div>

      <LensRayDiagram />
    </div>
  );
}
