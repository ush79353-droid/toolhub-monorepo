'use client';

import type { ReactNode } from 'react';
import {
  DATE_FORMAT_OPTIONS,
  YEAR_FORMAT_OPTIONS,
  type DateFormat,
  type PalindromeDateFieldErrors,
  type PalindromeDateInput,
  type YearFormat,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: PalindromeDateInput;
  errors: PalindromeDateFieldErrors;
  digitPatternHint?: string;
  onChange: (next: PalindromeDateInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

export function PalindromeDateForm({
  input,
  errors,
  digitPatternHint,
  onChange,
}: Props) {
  const set = (patch: Partial<PalindromeDateInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Do you have a few lucky dates in mind? A palindrome date reads the same
        forward and backward when written in a particular date format. Find
        palindrome dates between your selected dates.
      </p>

      <Section
        title="What are your preferences?"
        open={input.preferencesOpen}
        onToggle={() => set({ preferencesOpen: !input.preferencesOpen })}
      >
        <fieldset className="space-y-2">
          <legend className={labelClass}>Date format</legend>
          {DATE_FORMAT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-0.5 size-4 border-border"
                name="pd-date-format"
                value={opt.value}
                checked={input.dateFormat === opt.value}
                onChange={() =>
                  set({ dateFormat: opt.value as DateFormat })
                }
              />
              <span>
                {opt.label}
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  Example: {opt.example}
                </span>
              </span>
            </label>
          ))}
        </fieldset>

        <fieldset className="space-y-2">
          <legend className={labelClass}>Year format</legend>
          {YEAR_FORMAT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-0.5 size-4 border-border"
                name="pd-year-format"
                value={opt.value}
                checked={input.yearFormat === opt.value}
                onChange={() =>
                  set({ yearFormat: opt.value as YearFormat })
                }
              />
              <span>
                {opt.label}
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {opt.hint}
                </span>
              </span>
            </label>
          ))}
        </fieldset>

        {digitPatternHint ? (
          <p className={hintClass} aria-live="polite">
            {digitPatternHint}
          </p>
        ) : null}

        <label className="flex items-start gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="mt-0.5 size-4 rounded border-border"
            checked={input.showDigitString}
            onChange={(e) => set({ showDigitString: e.target.checked })}
          />
          <span>
            Display matching date digit strings
            <span className="mt-0.5 block text-xs text-muted-foreground">
              Shows the separator-free palindrome digits beside each match.
              Invalid calendar dates are always excluded; only dates inside your
              range are listed.
            </span>
          </span>
        </label>
      </Section>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="pd-start">
          Starting date
        </label>
        <input
          id="pd-start"
          type="date"
          className={inputClass}
          value={input.startDate}
          min="0001-01-01"
          max="9999-12-31"
          onChange={(e) => set({ startDate: e.target.value })}
          aria-invalid={Boolean(errors.startDate)}
        />
        <FieldError message={errors.startDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="pd-end">
          Ending date
        </label>
        <input
          id="pd-end"
          type="date"
          className={inputClass}
          value={input.endDate}
          min="0001-01-01"
          max="9999-12-31"
          onChange={(e) => set({ endDate: e.target.value })}
          aria-invalid={Boolean(errors.endDate)}
        />
        <FieldError message={errors.endDate} />
      </div>
    </div>
  );
}
