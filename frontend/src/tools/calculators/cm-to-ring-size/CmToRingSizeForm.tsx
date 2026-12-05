'use client';

import {
  applyCircumferenceCm,
  applyDiameterCm,
  formatDisplay,
} from './calculation';
import type {
  CmToRingSizeFieldErrors,
  CmToRingSizeInput,
  CmToRingSizeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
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
  input: CmToRingSizeInput;
  errors: CmToRingSizeFieldErrors;
  result: CmToRingSizeResult | null;
  onChange: (next: CmToRingSizeInput) => void;
}

export function CmToRingSizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className={cardClass}>
      <h3 className="text-[15px] font-semibold text-accent">
        Measurements to ring size
      </h3>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="crs-circ">
          Inside circumference
        </label>
        <div className="relative">
          <input
            id="crs-circ"
            type="number"
            step="any"
            min={0}
            className={`${inputClass} pr-12`}
            value={input.circumferenceCm}
            placeholder="e.g. 5.45"
            onChange={(e) =>
              onChange(applyCircumferenceCm(input, e.target.value))
            }
            aria-invalid={Boolean(errors.circumferenceCm)}
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
            cm
          </span>
        </div>
        <FieldError message={errors.circumferenceCm} />
      </div>

      <div>
        <label className={labelClass} htmlFor="crs-dia">
          Inside diameter
        </label>
        <div className="relative">
          <input
            id="crs-dia"
            type="number"
            step="any"
            min={0}
            className={`${inputClass} pr-12`}
            value={input.diameterCm}
            placeholder="e.g. 1.735"
            onChange={(e) => onChange(applyDiameterCm(input, e.target.value))}
            aria-invalid={Boolean(errors.diameterCm)}
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
            cm
          </span>
        </div>
        <FieldError message={errors.diameterCm} />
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
              <span className="text-muted-foreground">UK &amp; Australia:</span>{' '}
              {result.ukAustralia}
            </li>
            <li>
              <span className="text-muted-foreground">France &amp; Russia:</span>{' '}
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
            Enter circumference or diameter in cm to see equivalents.
          </p>
        )}
        <p className="mt-3 text-xs text-muted-foreground">
          Not every ring size has its equivalent in other countries. In that
          case, check out neighboring sizes.
        </p>
      </div>
    </div>
  );
}
