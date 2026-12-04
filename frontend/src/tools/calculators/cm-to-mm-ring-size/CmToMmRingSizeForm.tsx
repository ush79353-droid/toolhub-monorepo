'use client';

import { RingDiagram } from '../ring-size/RingDiagram';
import {
  applyConvertFromChange,
  applyMeasurementToInput,
  applySizeToInput,
  formatDisplay,
  listSizesForConvertFrom,
} from './calculation';
import {
  CONVERT_FROM_OPTIONS,
  type CmToMmRingSizeFieldErrors,
  type CmToMmRingSizeInput,
  type CmToMmRingSizeResult,
  type ConvertFromSystem,
  type MeasurementField,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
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
  input: CmToMmRingSizeInput;
  errors: CmToMmRingSizeFieldErrors;
  result: CmToMmRingSizeResult | null;
  onChange: (next: CmToMmRingSizeInput) => void;
}

export function CmToMmRingSizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const sizeOptions = listSizesForConvertFrom(input.convertFrom);

  const setField = (field: MeasurementField, value: string) => {
    onChange(applyMeasurementToInput(input, field, value));
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={cardClass}>
        <h3 className="text-[15px] font-semibold text-accent">
          Measurements to ring size
        </h3>
        <p className="text-xs text-muted-foreground">
          Enter any one measurement—the other three update automatically.
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="rs-dia-cm">
              Inside diameter (cm)
            </label>
            <input
              id="rs-dia-cm"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.diameterCm}
              placeholder="e.g. 1.735"
              onChange={(e) => setField('diameterCm', e.target.value)}
              aria-invalid={Boolean(errors.diameterCm)}
            />
            <FieldError message={errors.diameterCm} />
          </div>
          <div>
            <label className={labelClass} htmlFor="rs-dia-mm">
              Inside diameter (mm)
            </label>
            <input
              id="rs-dia-mm"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.diameterMm}
              placeholder="e.g. 17.35"
              onChange={(e) => setField('diameterMm', e.target.value)}
              aria-invalid={Boolean(errors.diameterMm)}
            />
            <FieldError message={errors.diameterMm} />
          </div>
          <div>
            <label className={labelClass} htmlFor="rs-circ-cm">
              Inside circumference (cm)
            </label>
            <input
              id="rs-circ-cm"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.circumferenceCm}
              placeholder="e.g. 5.45"
              onChange={(e) => setField('circumferenceCm', e.target.value)}
              aria-invalid={Boolean(errors.circumferenceCm)}
            />
            <FieldError message={errors.circumferenceCm} />
          </div>
          <div>
            <label className={labelClass} htmlFor="rs-circ-mm">
              Inside circumference (mm)
            </label>
            <input
              id="rs-circ-mm"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.circumferenceMm}
              placeholder="e.g. 54.5"
              onChange={(e) => setField('circumferenceMm', e.target.value)}
              aria-invalid={Boolean(errors.circumferenceMm)}
            />
            <FieldError message={errors.circumferenceMm} />
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <h3 className="text-[15px] font-semibold text-accent">
          Ring size equivalents
        </h3>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="rs-from">
              Convert from
            </label>
            <select
              id="rs-from"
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
            <label className={labelClass} htmlFor="rs-size">
              Ring size
            </label>
            <select
              id="rs-size"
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

        <div
          className="rounded-xl border border-border bg-muted/20 px-3 py-3 text-sm"
          aria-live="polite"
        >
          {result ? (
            <ul className="space-y-1.5 text-accent">
              <li>
                <span className="text-muted-foreground">US &amp; Canada:</span>{' '}
                <strong className="font-semibold text-primary">
                  {result.usCanada}
                </strong>
              </li>
              <li>
                <span className="text-muted-foreground">UK &amp; Australia:</span>{' '}
                {result.ukAustralia}
              </li>
              <li>
                <span className="text-muted-foreground">
                  France &amp; Russia:
                </span>{' '}
                {result.franceRussia}
              </li>
              <li>
                <span className="text-muted-foreground">Germany:</span>{' '}
                {result.germany}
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
        </div>
      </div>

      <RingDiagram
        diameterLabel={
          result
            ? `${formatDisplay(result.diameterMm, 2)} mm`
            : 'diameter'
        }
        circumferenceLabel={
          result
            ? `${formatDisplay(result.circumferenceMm, 2)} mm`
            : 'circumference'
        }
      />
    </div>
  );
}
