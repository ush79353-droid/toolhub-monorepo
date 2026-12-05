'use client';

import {
  applyCircumference,
  applyCircumferenceUnit,
  applyDiameter,
  applyDiameterUnit,
  formatDisplay,
} from './calculation';
import {
  UNIT_OPTIONS,
  type InchesToRingSizeFieldErrors,
  type InchesToRingSizeInput,
  type InchesToRingSizeResult,
  type LengthUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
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
  input: InchesToRingSizeInput;
  errors: InchesToRingSizeFieldErrors;
  result: InchesToRingSizeResult | null;
  onChange: (next: InchesToRingSizeInput) => void;
}

export function InchesToRingSizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <div className={cardClass}>
        <h3 className="text-[15px] font-semibold text-accent">
          Measurements to ring size
        </h3>
        {errors.form ? <FieldError message={errors.form} /> : null}

        <div>
          <label className={labelClass} htmlFor="irs-dia">
            Inside diameter
          </label>
          <div className="flex gap-2">
            <input
              id="irs-dia"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.diameter}
              placeholder="e.g. 0.683"
              onChange={(e) => onChange(applyDiameter(input, e.target.value))}
              aria-invalid={Boolean(errors.diameter)}
            />
            <select
              id="irs-dia-unit"
              className={selectClass}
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

        <div>
          <label className={labelClass} htmlFor="irs-circ">
            Inside circumference
          </label>
          <div className="flex gap-2">
            <input
              id="irs-circ"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.circumference}
              placeholder="e.g. 2.146"
              onChange={(e) =>
                onChange(applyCircumference(input, e.target.value))
              }
              aria-invalid={Boolean(errors.circumference)}
            />
            <select
              id="irs-circ-unit"
              className={selectClass}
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
              Enter diameter or circumference to see equivalents.
            </p>
          )}
          <p className="mt-3 text-xs text-muted-foreground">
            Not every ring size has an equivalent in other countries. If that is
            the case, check out neighboring sizes.
          </p>
        </div>
      </div>

      <details className="rounded-2xl border border-border bg-white p-4 shadow-sm open:pb-4 sm:p-5">
        <summary className="cursor-pointer text-[15px] font-semibold text-accent">
          Ring size equivalents
        </summary>
        <div className="mt-3 text-sm text-muted-foreground">
          {result ? (
            <ul className="space-y-1.5 text-accent">
              <li>US &amp; Canada: {result.usCanada}</li>
              <li>UK &amp; Australia: {result.ukAustralia}</li>
              <li>European: {result.european}</li>
              <li>Germany: {result.germany}</li>
              <li>Switzerland: {result.switzerland}</li>
              <li>Japan: {result.japan}</li>
            </ul>
          ) : (
            <p>Enter a measurement to load international equivalents.</p>
          )}
        </div>
      </details>
    </div>
  );
}
