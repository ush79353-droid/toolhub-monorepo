'use client';

import { RingDiagram } from '../ring-size/RingDiagram';
import {
  applyCircumference,
  applyCircumferenceUnit,
  applyConvertFromChange,
  applyDiameter,
  applyDiameterUnit,
  applySizeToInput,
  formatDisplay,
  listSizesForConvertFrom,
} from './calculation';
import {
  CONVERT_FROM_OPTIONS,
  UNIT_OPTIONS,
  type ConvertFromSystem,
  type LengthUnit,
  type MmToRingSizeFieldErrors,
  type MmToRingSizeInput,
  type MmToRingSizeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitSelectClass =
  'h-11 w-[4.5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: MmToRingSizeInput;
  errors: MmToRingSizeFieldErrors;
  result: MmToRingSizeResult | null;
  onChange: (next: MmToRingSizeInput) => void;
}

export function MmToRingSizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const sizeOptions = listSizesForConvertFrom(input.convertFrom);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={cardClass}>
        <h3 className="text-[15px] font-semibold text-accent">
          Measurements to ring size
        </h3>
        <p className="text-xs text-muted-foreground">
          Enter inside circumference or diameter (default mm). Units: mm, cm,
          in. Fields stay synced via C = πD.
        </p>

        <div>
          <label className={labelClass} htmlFor="mmrs-circ">
            Inside circumference
          </label>
          <div className="flex gap-2">
            <input
              id="mmrs-circ"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.circumference}
              placeholder="e.g. 54.49"
              onChange={(e) =>
                onChange(applyCircumference(input, e.target.value))
              }
              aria-invalid={Boolean(errors.circumference)}
            />
            <select
              id="mmrs-circ-unit"
              className={unitSelectClass}
              value={input.circumferenceUnit}
              aria-label="Inside circumference unit"
              onChange={(e) =>
                onChange(
                  applyCircumferenceUnit(input, e.target.value as LengthUnit)
                )
              }
            >
              {UNIT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.circumference} />
        </div>

        <div>
          <label className={labelClass} htmlFor="mmrs-dia">
            Inside diameter
          </label>
          <div className="flex gap-2">
            <input
              id="mmrs-dia"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.diameter}
              placeholder="e.g. 17.35"
              onChange={(e) => onChange(applyDiameter(input, e.target.value))}
              aria-invalid={Boolean(errors.diameter)}
            />
            <select
              id="mmrs-dia-unit"
              className={unitSelectClass}
              value={input.diameterUnit}
              aria-label="Inside diameter unit"
              onChange={(e) =>
                onChange(
                  applyDiameterUnit(input, e.target.value as LengthUnit)
                )
              }
            >
              {UNIT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.diameter} />
        </div>

        <div
          className="rounded-xl border border-border bg-muted/20 px-3 py-3 text-sm"
          aria-live="polite"
        >
          <p className="mb-2 text-[13px] font-semibold text-accent">
            International equivalents
          </p>
          {result ? (
            <ul className="space-y-1.5 text-accent">
              <li>
                <span className="text-muted-foreground">US &amp; Canada:</span>{' '}
                <strong className="font-semibold text-primary">
                  {result.usCanada}
                </strong>
              </li>
              <li>
                <span className="text-muted-foreground">
                  UK &amp; Australia:
                </span>{' '}
                {result.ukAustralia}
              </li>
              <li>
                <span className="text-muted-foreground">European:</span>{' '}
                {result.european}
              </li>
              <li>
                <span className="text-muted-foreground">Germany:</span>{' '}
                {result.germany}
              </li>
              <li>
                <span className="text-muted-foreground">France:</span>{' '}
                {result.france}
              </li>
              <li>
                <span className="text-muted-foreground">Switzerland:</span>{' '}
                {result.switzerland}
              </li>
              <li>
                <span className="text-muted-foreground">Japan:</span>{' '}
                {result.japan}
              </li>
              {result.matchedApproximate ? (
                <li className="text-xs text-muted-foreground">
                  Nearest chart match
                  {result.diameterDeltaMm != null
                    ? ` (ΔD ${formatDisplay(result.diameterDeltaMm, 2)} mm)`
                    : ''}
                  .
                </li>
              ) : null}
            </ul>
          ) : (
            <p className="text-muted-foreground">
              Enter a measurement or choose a ring size to see equivalents.
            </p>
          )}
          <p className="mt-3 text-xs text-muted-foreground">
            Not every ring size has an equivalent in other countries. In that
            case, check out neighboring sizes.
          </p>
        </div>
      </div>

      <div className={cardClass}>
        <h3 className="text-[15px] font-semibold text-accent">
          Ring size equivalents
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="mmrs-from">
              Convert from…
            </label>
            <select
              id="mmrs-from"
              className={selectClass}
              value={input.convertFrom}
              onChange={(e) =>
                onChange(
                  applyConvertFromChange(
                    input,
                    e.target.value as ConvertFromSystem
                  )
                )
              }
            >
              {CONVERT_FROM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="mmrs-size">
              Ring size
            </label>
            <select
              id="mmrs-size"
              className={selectClass}
              value={input.ringSize}
              onChange={(e) =>
                onChange(applySizeToInput(input, e.target.value))
              }
              aria-invalid={Boolean(errors.ringSize)}
            >
              <option value="">Select size</option>
              {sizeOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <FieldError message={errors.ringSize} />
          </div>
        </div>
      </div>

      <RingDiagram
        diameterLabel={
          result
            ? `${formatDisplay(result.diameterMm, 2)} mm`
            : 'inside Ø'
        }
        circumferenceLabel={
          result
            ? `${formatDisplay(result.circumferenceMm, 2)} mm`
            : 'inside C'
        }
      />
    </div>
  );
}
