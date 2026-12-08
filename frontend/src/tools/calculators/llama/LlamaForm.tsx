'use client';

import type { LlamaFieldErrors, LlamaInput, LlamaResult } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex min-h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: LlamaInput;
  errors: LlamaFieldErrors;
  result: LlamaResult | null;
  onChange: (input: LlamaInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function LlamaForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimated due date uses mating + 342 days (Omni), with a typical window
        of +332 to +352 days.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="llama-mating">
            Mating date
          </label>
          <input
            id="llama-mating"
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
          <label className={labelClass} htmlFor="llama-due">
            Due date
          </label>
          <input
            id="llama-due"
            type="date"
            className={inputClass}
            value={input.dueDate}
            onChange={(e) =>
              onChange({
                ...input,
                dueDate: e.target.value,
                lastEdited: 'dueDate',
              })
            }
            aria-invalid={Boolean(errors.dueDate)}
          />
          <FieldError message={errors.dueDate} />
        </div>
        <div>
          <p className={labelClass}>Pregnancy day (UTC)</p>
          <div className={readClass}>
            {result ? String(result.pregnancyDay) : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Days until due (UTC)</p>
          <div className={readClass}>
            {result ? String(result.daysUntilDue) : '—'}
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
