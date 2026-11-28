'use client';

import type {
  SobrietyFieldErrors,
  SobrietyInput,
  SobrietyResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: SobrietyInput;
  errors: SobrietyFieldErrors;
  result: SobrietyResult | null;
  onChange: (input: SobrietyInput) => void;
}

export function SobrietyForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<SobrietyInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="Sobriety dates">
        <div>
          <label className={labelClass} htmlFor="sob-start">
            Sobriety date
          </label>
          <input
            id="sob-start"
            type="date"
            className={inputClass}
            value={input.sobrietyDateIso}
            onChange={(e) => set({ sobrietyDateIso: e.target.value })}
          />
          {errors.sobrietyDateIso ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.sobrietyDateIso}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sob-current">
            Current date
          </label>
          <input
            id="sob-current"
            type="date"
            className={inputClass}
            value={input.currentDateIso}
            onChange={(e) => set({ currentDateIso: e.target.value })}
          />
          {errors.currentDateIso ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.currentDateIso}
            </p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Sobriety duration">
        <p className={labelClass}>You have been sober for…</p>
        <div className="grid grid-cols-3 gap-2">
          <div className={resultBox}>
            {result ? `${result.years}` : '—'}
            <span className="ml-1 text-xs text-muted-foreground">yrs</span>
          </div>
          <div className={resultBox}>
            {result ? `${result.months}` : '—'}
            <span className="ml-1 text-xs text-muted-foreground">mos</span>
          </div>
          <div className={resultBox}>
            {result ? `${result.days}` : '—'}
            <span className="ml-1 text-xs text-muted-foreground">days</span>
          </div>
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">
            Total calendar days: {result.totalDays}
          </p>
        ) : null}
      </section>

      {errors.form ? (
        <p className="text-xs text-destructive">{errors.form}</p>
      ) : null}
    </form>
  );
}
