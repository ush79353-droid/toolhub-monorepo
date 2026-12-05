'use client';

import {
  EXAMPLES,
  TIME_UNIT_OPTIONS,
  type FortyFiveDayFieldErrors,
  type FortyFiveDayInput,
  type FortyFiveDayResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium text-accent';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: FortyFiveDayInput;
  errors: FortyFiveDayFieldErrors;
  result: FortyFiveDayResult | null;
  onChange: (next: FortyFiveDayInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FortyFiveDayForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<FortyFiveDayInput>) =>
    onChange({ ...input, ...patch });

  const applyExample = (id: (typeof EXAMPLES)[number]['id']) => {
    const ex = EXAMPLES.find((e) => e.id === id);
    if (!ex) return;
    onChange({
      ...input,
      amount: ex.amount,
      unit: ex.unit,
      fromDate: ex.fromDate,
      toDate: ex.toDate,
      lastEdited: ex.lastEdited,
    });
  };

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="f45-amount">
          Time between
        </label>
        <div className="flex gap-2">
          <input
            id="f45-amount"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.amount}
            onChange={(e) =>
              set({ amount: e.target.value, lastEdited: 'amount' })
            }
            aria-invalid={Boolean(errors.amount)}
          />
          <select
            className={`${inputClass} max-w-[8rem]`}
            value={input.unit}
            aria-label="Duration unit"
            onChange={(e) =>
              set({
                unit: e.target.value as TimeUnit,
                lastEdited: 'amount',
              })
            }
          >
            {TIME_UNIT_OPTIONS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.amount} />
        <p className="mt-1 text-xs text-muted-foreground">
          Default is 45 days.
        </p>
      </div>

      <div>
        <label className={labelClass} htmlFor="f45-from">
          From
        </label>
        <input
          id="f45-from"
          type="date"
          className={inputClass}
          value={
            result?.calculationMode === 'reverse'
              ? result.startDate
              : input.fromDate
          }
          onChange={(e) => {
            const both = Boolean(input.toDate.trim());
            set({
              fromDate: e.target.value,
              lastEdited: both ? 'both' : 'from',
            });
          }}
          aria-invalid={Boolean(errors.fromDate)}
        />
        <FieldError message={errors.fromDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="f45-to">
          To
        </label>
        <input
          id="f45-to"
          type="date"
          className={inputClass}
          value={
            result?.calculationMode === 'forward'
              ? result.endDate
              : input.toDate
          }
          onChange={(e) => {
            const both = Boolean(input.fromDate.trim());
            set({
              toDate: e.target.value,
              lastEdited: both ? 'both' : 'to',
            });
          }}
          aria-invalid={Boolean(errors.toDate)}
        />
        <FieldError message={errors.toDate} />
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="h-4 w-4 accent-primary"
          checked={input.includeEndDate}
          onChange={(e) => set({ includeEndDate: e.target.checked })}
        />
        Include end date
      </label>
      <p className="text-xs text-muted-foreground">
        Unchecked (default): To is excluded from the count. Checked: To is
        included (exclusive days + 1).
      </p>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <p className="text-sm font-semibold text-accent">Check our examples</p>
        <ul className="mt-2 space-y-2">
          {EXAMPLES.map((ex) => (
            <li key={ex.id}>
              <button
                type="button"
                className="text-left text-sm text-primary underline-offset-2 hover:underline"
                onClick={() => applyExample(ex.id)}
              >
                {ex.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className={labelClass}>Result</p>
        <div className={outClass} aria-live="polite">
          {result ? (
            <>
              <p>{result.resultHeadline}</p>
              <p className="mt-1 tabular-nums">
                {result.resultLong} ({result.resultDate})
              </p>
            </>
          ) : (
            '—'
          )}
        </div>
        {result ? (
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            <li>
              From {result.startDate} → To {result.endDate}
            </li>
            <li>
              {result.amount} {result.unit} ·{' '}
              {result.includeEndDate ? 'include end' : 'exclude end'} ·{' '}
              {result.calculationMode}
            </li>
            <li>
              Calendar days: {result.totalCalendarDays.toLocaleString('en-US')}
            </li>
            {result.matchesSelectedDuration != null ? (
              <li>
                {result.matchesSelectedDuration
                  ? 'Span matches the selected duration.'
                  : 'Span does not match the selected duration.'}
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
