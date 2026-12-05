'use client';

import { localTodayIso } from './types';
import type {
  ChristmasCountdownFieldErrors,
  ChristmasCountdownInput,
  ChristmasCountdownResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: ChristmasCountdownInput;
  errors: ChristmasCountdownFieldErrors;
  result: ChristmasCountdownResult | null;
  onChange: (next: ChristmasCountdownInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ChristmasCountdownForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ChristmasCountdownInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="ccd-from">
          From
        </label>
        <input
          id="ccd-from"
          type="date"
          className={inputClass}
          value={input.fromDate}
          onChange={(e) => set({ fromDate: e.target.value })}
          aria-invalid={Boolean(errors.fromDate)}
        />
        <FieldError message={errors.fromDate} />
        <button
          type="button"
          className="mt-2 text-sm font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => set({ fromDate: localTodayIso() })}
        >
          Today
        </button>
      </div>

      <div
        className="rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-center"
        aria-live="polite"
      >
        {result ? (
          <>
            <p className="text-base font-semibold text-primary">
              {result.primaryLabel}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Target: {result.targetLabel} ({result.weekdayLabel})
            </p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Select a From date to see days until the next Christmas.
          </p>
        )}
      </div>
    </div>
  );
}
