'use client';

import { PartyPopper } from 'lucide-react';
import type {
  NewYearCountdownFieldErrors,
  NewYearCountdownInput,
  NewYearCountdownResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: NewYearCountdownInput;
  errors: NewYearCountdownFieldErrors;
  result: NewYearCountdownResult | null;
  onChange: (next: NewYearCountdownInput) => void;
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

export function NewYearCountdownForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<NewYearCountdownInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="ny-from">
          From
        </label>
        <input
          id="ny-from"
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
        <p className={labelClass}>New Year countdown</p>

        {result?.isCelebration ? (
          <div
            className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-6 text-center text-lg font-semibold text-amber-950"
            role="status"
            aria-live="polite"
          >
            <PartyPopper
              className="mx-auto mb-2 h-6 w-6 text-amber-700"
              aria-hidden
            />
            {result.celebrationMessage}
            <p className="mt-2 text-sm font-normal text-amber-900">
              Next celebration: {result.targetLabel} ({result.timezoneLabel}).
            </p>
          </div>
        ) : null}

        {result && !result.isCelebration ? (
          <>
            <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-accent">
              <PartyPopper className="h-4 w-4 text-primary" aria-hidden />
              Only…
            </p>
            <div
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              aria-hidden="true"
            >
              <Unit
                label="Day(s)"
                value={result.days.toLocaleString('en-US')}
              />
              <Unit
                label="Hour(s)"
                value={String(result.hours).padStart(2, '0')}
              />
              <Unit
                label="Minute(s)"
                value={String(result.minutes).padStart(2, '0')}
              />
              <Unit
                label="Second(s)"
                value={String(result.seconds).padStart(2, '0')}
              />
            </div>
            <p className="mt-2 text-sm font-medium text-accent">
              Until the New Year celebration.
            </p>
            <p className="sr-only" role="status" aria-live="polite">
              {result.formattedResult} until {result.targetLabel}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Target: {result.targetLabel} · {result.timezoneLabel}
            </p>
            <p className="text-xs text-muted-foreground">
              From {result.fromLabel}
            </p>
          </>
        ) : null}

        {!result ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
            Enter a starting date and time to count down to the next New Year.
          </div>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
