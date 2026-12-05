'use client';

import {
  ANNIVERSARY_TYPE_OPTIONS,
  type AnniversaryFieldErrors,
  type AnniversaryInput,
  type AnniversaryType,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: AnniversaryInput;
  errors: AnniversaryFieldErrors;
  onChange: (next: AnniversaryInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AnniversaryForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<AnniversaryInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Enter the original anniversary date to see elapsed time, the next annual
        date, and milestone countdowns. Feb 29 dates use March 1 in non-leap
        years.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="ann-date">
          Anniversary date
        </label>
        <input
          id="ann-date"
          type="date"
          className={inputClass}
          value={input.anniversaryDate}
          onChange={(e) => set({ anniversaryDate: e.target.value })}
          aria-invalid={Boolean(errors.anniversaryDate)}
        />
        <FieldError message={errors.anniversaryDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="ann-type">
          Anniversary type
        </label>
        <select
          id="ann-type"
          className={inputClass}
          value={input.anniversaryType}
          onChange={(e) => {
            const anniversaryType = e.target.value as AnniversaryType;
            set({
              anniversaryType,
              isWeddingDate:
                anniversaryType === 'wedding' ? true : input.isWeddingDate,
            });
          }}
        >
          {ANNIVERSARY_TYPE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="size-4 rounded border-border"
          checked={input.isWeddingDate}
          onChange={(e) => set({ isWeddingDate: e.target.checked })}
        />
        Is this the date you got married?
      </label>

      <p className="text-xs text-muted-foreground">
        Wedding context personalizes labels and shows traditional/modern gift
        suggestions for the upcoming milestone. Gift lists are illustrative, not
        universal.
      </p>
    </div>
  );
}
