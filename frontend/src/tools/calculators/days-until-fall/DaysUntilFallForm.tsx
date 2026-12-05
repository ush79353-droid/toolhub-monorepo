'use client';

import { localTodayIso } from './types';
import type {
  DaysUntilFallFieldErrors,
  DaysUntilFallInput,
  DaysUntilFallResult,
  Hemisphere,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: DaysUntilFallInput;
  errors: DaysUntilFallFieldErrors;
  result: DaysUntilFallResult | null;
  onChange: (next: DaysUntilFallInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Unit({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-2 py-3 text-center shadow-sm">
      <p className="text-2xl font-semibold tabular-nums text-primary sm:text-3xl">
        {value}
      </p>
      <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

export function DaysUntilFallForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DaysUntilFallInput>) =>
    onChange({ ...input, ...patch });

  const setHemisphere = (hemisphere: Hemisphere) =>
    onChange({
      ...input,
      hemisphere,
      equinoxAuto: true,
    });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="duf-from">
          From
        </label>
        <input
          id="duf-from"
          type="date"
          className={inputClass}
          value={input.fromDate}
          onChange={(e) =>
            set({
              fromDate: e.target.value,
              equinoxAuto: true,
              fromFollowsNow: e.target.value === localTodayIso(),
            })
          }
          aria-invalid={Boolean(errors.fromDate)}
        />
        <FieldError message={errors.fromDate} />
        <button
          type="button"
          className="mt-2 text-sm font-medium text-primary underline-offset-2 hover:underline"
          onClick={() =>
            set({
              fromDate: localTodayIso(),
              fromFollowsNow: true,
              equinoxAuto: true,
            })
          }
        >
          Today
        </button>
      </div>

      <fieldset>
        <legend className={labelClass}>Hemisphere</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(
            [
              ['northern', 'Northern Hemisphere'],
              ['southern', 'Southern Hemisphere'],
            ] as const
          ).map(([value, label]) => {
            const selected = input.hemisphere === value;
            return (
              <label
                key={value}
                className={`flex h-11 cursor-pointer items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors ${
                  selected
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-white text-accent hover:bg-muted/40'
                }`}
              >
                <input
                  type="radio"
                  name="duf-hemisphere"
                  className="sr-only"
                  checked={selected}
                  onChange={() => setHemisphere(value)}
                />
                {label}
              </label>
            );
          })}
        </div>
        <FieldError message={errors.hemisphere} />
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="duf-equinox">
          Autumnal Equinox Date
        </label>
        <input
          id="duf-equinox"
          type="datetime-local"
          step={1}
          className={inputClass}
          value={input.equinoxIsoLocal}
          onChange={(e) =>
            set({
              equinoxIsoLocal: e.target.value,
              equinoxAuto: false,
            })
          }
          aria-invalid={Boolean(errors.equinoxIsoLocal)}
        />
        <FieldError message={errors.equinoxIsoLocal} />
        <p className="mt-1 text-xs text-muted-foreground">
          Auto-filled from the next {input.hemisphere === 'northern' ? 'September' : 'March'}{' '}
          equinox. Edit to override; changing From or Hemisphere restores the
          automatic target.
        </p>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <p className={labelClass}>Time until fall</p>
        {result ? (
          result.isPast ? (
            <div
              className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-6 text-center text-base font-semibold text-amber-950"
              role="status"
            >
              {result.primaryLabel}
              <p className="mt-1 text-sm font-normal text-amber-900">
                {result.statusLabel}
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <Unit
                  label="Days"
                  value={result.days.toLocaleString('en-US')}
                />
                <Unit
                  label="Hours"
                  value={String(result.hours).padStart(2, '0')}
                />
                <Unit
                  label="Minutes"
                  value={String(result.minutes).padStart(2, '0')}
                />
                <Unit
                  label="Seconds"
                  value={String(result.seconds).padStart(2, '0')}
                />
              </div>
              <p className="mt-3 text-sm font-medium text-primary">
                {result.primaryLabel}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {result.statusLabel} Target: {result.equinoxLabel}.
              </p>
            </>
          )
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
            Choose a From date and hemisphere to start the fall countdown.
          </div>
        )}
      </div>
    </div>
  );
}
