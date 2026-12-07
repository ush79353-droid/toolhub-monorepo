'use client';

import type {
  CatPregnancyFieldErrors,
  CatPregnancyInput,
  CatPregnancyResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex min-h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: CatPregnancyInput;
  errors: CatPregnancyFieldErrors;
  result: CatPregnancyResult | null;
  onChange: (input: CatPregnancyInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CatPregnancyForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter the estimated mating date. Typical gestation is about 63 days
        (often 58–71). Confirm pregnancy with a veterinarian.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="cat-preg-mating">
            Mating date
          </label>
          <input
            id="cat-preg-mating"
            type="date"
            className={inputClass}
            value={input.matingDate}
            onChange={(e) => onChange({ matingDate: e.target.value })}
            aria-invalid={Boolean(errors.matingDate)}
          />
          <FieldError message={errors.matingDate} />
        </div>

        <div>
          <p className={labelClass}>Due date</p>
          <div className={readClass}>
            {result ? result.dueDateLabel : '—'}
          </div>
        </div>

        <div>
          <p className={labelClass}>Expected window (58–71 days)</p>
          <div className={readClass}>
            {result ? result.rangeLabel : '—'}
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
