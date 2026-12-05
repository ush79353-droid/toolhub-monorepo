'use client';

import type {
  VacationCountdownFieldErrors,
  VacationCountdownInput,
  VacationCountdownResult,
} from './types';
import { MODEL_NOTE, DISCLAIMER } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: VacationCountdownInput;
  errors: VacationCountdownFieldErrors;
  result: VacationCountdownResult | null;
  onChange: (next: VacationCountdownInput) => void;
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

export function VacationCountdownForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<VacationCountdownInput>) =>
    onChange({ ...input, ...patch });

  const showCountdown = result != null && !result.isPast;

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="vc-from">
          From
        </label>
        <input
          id="vc-from"
          type="datetime-local"
          step={1}
          className={inputClass}
          value={input.fromIsoLocal}
          onChange={(e) =>
            set({ fromIsoLocal: e.target.value, fromFollowsNow: false })
          }
          aria-invalid={Boolean(errors.fromIsoLocal)}
        />
        <FieldError message={errors.fromIsoLocal} />
        <label className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <input
            type="checkbox"
            className="rounded border-border"
            checked={input.fromFollowsNow}
            onChange={(e) => set({ fromFollowsNow: e.target.checked })}
          />
          Keep From synced to the live clock
        </label>
      </div>

      <div>
        <label className={labelClass} htmlFor="vc-to">
          To
        </label>
        <input
          id="vc-to"
          type="datetime-local"
          step={1}
          className={inputClass}
          value={input.toIsoLocal}
          onChange={(e) => set({ toIsoLocal: e.target.value })}
          aria-invalid={Boolean(errors.toIsoLocal)}
        />
        <FieldError message={errors.toIsoLocal} />
      </div>

      <div>
        <p className={labelClass}>Vacation countdown</p>
        {result?.isPast ? (
          <div
            className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-6 text-center text-lg font-semibold text-amber-950"
            role="status"
            aria-live="polite"
          >
            Your vacation has already started.
            <p className="mt-1 text-sm font-normal text-amber-900">
              From {result.fromLabel} to {result.toLabel}.
              {result.isZero ? ' (same moment)' : ''}
            </p>
          </div>
        ) : null}

        {showCountdown ? (
          <>
            <p className="mb-2 text-sm font-medium text-accent">
              {result.statusLabel}
            </p>
            <div
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              aria-hidden="true"
            >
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
            <p className="sr-only" role="status" aria-live="polite">
              {result.formattedResult}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.formattedResult}. From {result.fromLabel} to{' '}
              {result.toLabel}.
            </p>
          </>
        ) : null}

        {!result ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
            Enter From and your vacation To date/time to see days, hours,
            minutes, and seconds remaining.
          </div>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
