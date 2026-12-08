'use client';

import { formatUsDate } from './calculation';
import type {
  SwineGestationFieldErrors,
  SwineGestationInput,
  SwineGestationResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex min-h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: SwineGestationInput;
  errors: SwineGestationFieldErrors;
  result: SwineGestationResult | null;
  onChange: (input: SwineGestationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function SwineGestationForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="sw-breeding">
            Breeding date
          </label>
          <input
            id="sw-breeding"
            type="date"
            className={inputClass}
            value={input.breedingDate}
            onChange={(e) =>
              onChange({
                ...input,
                breedingDate: e.target.value,
                lastEdited: 'breedingDate',
              })
            }
            aria-invalid={Boolean(errors.breedingDate)}
          />
          <FieldError message={errors.breedingDate} />
        </div>
        <div>
          <label className={labelClass} htmlFor="sw-farrow">
            Farrowing date
          </label>
          <input
            id="sw-farrow"
            type="date"
            className={inputClass}
            value={input.farrowingDate}
            onChange={(e) =>
              onChange({
                ...input,
                farrowingDate: e.target.value,
                lastEdited: 'farrowingDate',
              })
            }
            aria-invalid={Boolean(errors.farrowingDate)}
          />
          <FieldError message={errors.farrowingDate} />
        </div>
        <div>
          <p className={labelClass}>Typical farrowing window</p>
          <div className={readClass}>
            {result
              ? `${formatUsDate(result.earliestDueIso)} – ${formatUsDate(result.latestDueIso)}`
              : '—'}
          </div>
        </div>
      </div>
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
