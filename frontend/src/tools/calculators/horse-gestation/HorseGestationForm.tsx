'use client';

import type {
  HorseGestationFieldErrors,
  HorseGestationInput,
  HorseGestationResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex min-h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: HorseGestationInput;
  errors: HorseGestationFieldErrors;
  result: HorseGestationResult | null;
  onChange: (input: HorseGestationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function HorseGestationForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimated foaling date uses mating + 338 days (Omni), with a typical
        window of +331 to +346 days.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="hg-mating">
            Mating date
          </label>
          <input
            id="hg-mating"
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
          <label className={labelClass} htmlFor="hg-foal">
            Foaling date
          </label>
          <input
            id="hg-foal"
            type="date"
            className={inputClass}
            value={input.foalingDate}
            onChange={(e) =>
              onChange({
                ...input,
                foalingDate: e.target.value,
                lastEdited: 'foalingDate',
              })
            }
            aria-invalid={Boolean(errors.foalingDate)}
          />
          <FieldError message={errors.foalingDate} />
        </div>
        <div>
          <p className={labelClass}>Pregnancy day (UTC)</p>
          <div className={readClass}>
            {result ? String(result.pregnancyDay) : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Days until foaling (UTC)</p>
          <div className={readClass}>
            {result ? String(result.daysUntilFoaling) : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Earliest / latest (window)</p>
          <div className={readClass}>
            {result
              ? `${result.earliestLabel} – ${result.latestLabel}`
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
