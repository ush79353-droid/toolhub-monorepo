'use client';

import type {
  PregnancyCountdownFieldErrors,
  PregnancyCountdownInput,
  PregnancyCountdownResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium tabular-nums text-accent';

interface Props {
  input: PregnancyCountdownInput;
  errors: PregnancyCountdownFieldErrors;
  result: PregnancyCountdownResult | null;
  onChange: (next: PregnancyCountdownInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PregnancyCountdownForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PregnancyCountdownInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Enter the first day of your last menstrual period (From). Leave To blank
        to estimate the due date as LMP + 280 days, or enter a known due date in
        To for a direct countdown. Educational estimate only.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="pc-from">
          From
        </label>
        <p className="mb-1.5 text-xs text-muted-foreground">
          First day of last menstrual period (LMP)
        </p>
        <input
          id="pc-from"
          type="date"
          className={inputClass}
          value={input.fromDate}
          onChange={(e) => set({ fromDate: e.target.value })}
          aria-invalid={Boolean(errors.fromDate)}
        />
        <FieldError message={errors.fromDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="pc-to">
          To
        </label>
        <p className="mb-1.5 text-xs text-muted-foreground">
          Estimated due date (optional if From is set — otherwise required)
        </p>
        <input
          id="pc-to"
          type="date"
          className={inputClass}
          value={input.toDate}
          onChange={(e) => set({ toDate: e.target.value })}
          aria-invalid={Boolean(errors.toDate)}
        />
        <FieldError message={errors.toDate} />
      </div>

      <div>
        <p className={labelClass}>Pregnancy countdown</p>
        <div
          className={`${outClass} text-2xl font-semibold text-primary`}
          aria-live="polite"
        >
          {result ? result.primaryLabel : '—'}
        </div>
        {result ? (
          <div className="mt-3 space-y-3">
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>
                Estimated due date:{' '}
                <span className="font-medium text-accent">
                  {result.dueDateLabel}
                </span>
                {result.eddComputedFromLmp ? ' (LMP + 280 days)' : ''}
              </li>
              <li>
                Gestational age:{' '}
                <span className="font-medium text-accent">
                  {result.gestationalLabel}
                </span>{' '}
                ({result.elapsedDays.toLocaleString('en-US')} days from LMP)
              </li>
              <li>{result.statusLabel}</li>
              <li>
                As of {result.asOfLabel}
                {result.mode === 'direct-due'
                  ? ' · LMP reference estimated as EDD − 280'
                  : ''}
              </li>
            </ul>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                <span>Progress vs 40-week estimate</span>
                <span className="tabular-nums font-medium text-accent">
                  {result.progressPercent}%
                </span>
              </div>
              <div
                className="h-2 overflow-hidden rounded-full bg-muted"
                role="progressbar"
                aria-valuenow={Math.round(result.progressPercent)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Estimated pregnancy progress toward 40 weeks"
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width]"
                  style={{ width: `${result.progressPercent}%` }}
                />
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Relative to a conventional 280-day timeline—not a clinical fetal
                assessment.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
