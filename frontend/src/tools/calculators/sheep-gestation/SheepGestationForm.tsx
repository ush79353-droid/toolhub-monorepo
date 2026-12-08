'use client';

import type {
  SheepGestationFieldErrors,
  SheepGestationInput,
  SheepGestationResult,
} from './types';
import { formatUsDate } from './calculation';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex min-h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: SheepGestationInput;
  errors: SheepGestationFieldErrors;
  result: SheepGestationResult | null;
  onChange: (input: SheepGestationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function SheepGestationForm({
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
          <label className={labelClass} htmlFor="sg-mating">
            Mating date
          </label>
          <input
            id="sg-mating"
            type="date"
            className={inputClass}
            value={input.matingDate}
            onChange={(e) =>
              onChange({
                ...input,
                matingDate: e.target.value,
                lastEdited: 'matingDate',
              })
            }
            aria-invalid={Boolean(errors.matingDate)}
          />
          <FieldError message={errors.matingDate} />
        </div>
        <div>
          <label className={labelClass} htmlFor="sg-lambing">
            Lambing date
          </label>
          <input
            id="sg-lambing"
            type="date"
            className={inputClass}
            value={input.lambingDate}
            onChange={(e) =>
              onChange({
                ...input,
                lambingDate: e.target.value,
                lastEdited: 'lambingDate',
              })
            }
            aria-invalid={Boolean(errors.lambingDate)}
          />
          <FieldError message={errors.lambingDate} />
        </div>
        <div>
          <p className={labelClass}>Typical lambing window</p>
          <div className={readClass}>
            {result
              ? `${formatUsDate(result.rangeStartIso)} – ${formatUsDate(result.rangeEndIso)}`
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
