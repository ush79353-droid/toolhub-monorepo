'use client';

import type { ReactNode } from 'react';
import {
  CALENDAR_OPTIONS,
  CHINESE_MODE_OPTIONS,
  type ChineseInputMode,
  type LunarAgeFieldErrors,
  type LunarAgeInput,
  type LunarCalendarType,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const readonlyClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-semibold tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

interface Props {
  input: LunarAgeInput;
  errors: LunarAgeFieldErrors;
  resultAgeDisplay: string;
  onChange: (next: LunarAgeInput) => void;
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

export function LunarAgeForm({
  input,
  errors,
  resultAgeDisplay,
  onChange,
}: Props) {
  const set = (patch: Partial<LunarAgeInput>) =>
    onChange({ ...input, ...patch });

  const isChinese = input.calendarType === 'chinese';
  const showCny = isChinese && input.chineseMode === 'current-age';
  const showCurrentAge = isChinese && input.chineseMode === 'current-age';
  const showBirthDate = !isChinese || input.chineseMode === 'birth-date';

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Chinese traditional age and Hijri age are different systems. Chinese New
        Year controls apply only to the simplified Chinese current-age method.
      </p>

      <Section
        title="Calculate using"
        open={input.calendarOpen}
        onToggle={() => set({ calendarOpen: !input.calendarOpen })}
      >
        <fieldset className="space-y-2">
          <legend className="sr-only">Calendar system</legend>
          {CALENDAR_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="size-4 border-border"
                name="lunar-calendar"
                value={opt.value}
                checked={input.calendarType === opt.value}
                onChange={() =>
                  set({ calendarType: opt.value as LunarCalendarType })
                }
              />
              {opt.label}
            </label>
          ))}
        </fieldset>
      </Section>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="mb-3 text-sm font-semibold text-accent">
          Calculate your lunar age
        </p>

        {isChinese ? (
          <fieldset className="mb-3 space-y-2">
            <legend className={labelClass}>Chinese input</legend>
            {CHINESE_MODE_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  className="size-4 border-border"
                  name="chinese-mode"
                  value={opt.value}
                  checked={input.chineseMode === opt.value}
                  onChange={() =>
                    set({ chineseMode: opt.value as ChineseInputMode })
                  }
                />
                {opt.label}
              </label>
            ))}
          </fieldset>
        ) : (
          <p className="mb-3 text-xs text-muted-foreground">
            Hijri mode uses your Gregorian date of birth and as-of date
            (Umm al-Qura). The Chinese New Year checkbox is not used.
          </p>
        )}

        {showCny ? (
          <label className="mb-3 flex items-start gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="mt-0.5 size-4 rounded border-border"
              checked={input.chineseNewYearOccurred}
              onChange={(e) =>
                set({ chineseNewYearOccurred: e.target.checked })
              }
            />
            <span>
              Chinese New Year has occurred
              <span className="mt-0.5 block text-xs text-muted-foreground">
                For the simplified method only. Uncheck if New Year has not yet
                arrived this Gregorian year.
              </span>
            </span>
          </label>
        ) : null}

        <div className="space-y-3">
          {showCurrentAge ? (
            <div>
              <label className={labelClass} htmlFor="la-current-age">
                Your current age
              </label>
              <input
                id="la-current-age"
                className={inputClass}
                inputMode="numeric"
                value={input.currentAge}
                onChange={(e) => set({ currentAge: e.target.value })}
                aria-invalid={Boolean(errors.currentAge)}
              />
              <FieldError message={errors.currentAge} />
            </div>
          ) : null}

          {showBirthDate ? (
            <>
              <div>
                <label className={labelClass} htmlFor="la-birth">
                  Date of birth
                </label>
                <input
                  id="la-birth"
                  type="date"
                  className={inputClass}
                  value={input.birthDate}
                  onChange={(e) => set({ birthDate: e.target.value })}
                  aria-invalid={Boolean(errors.birthDate)}
                />
                <FieldError message={errors.birthDate} />
              </div>
              <div>
                <label className={labelClass} htmlFor="la-current-date">
                  Current date
                </label>
                <input
                  id="la-current-date"
                  type="date"
                  className={inputClass}
                  value={input.currentDate}
                  onChange={(e) => set({ currentDate: e.target.value })}
                  aria-invalid={Boolean(errors.currentDate)}
                />
                <FieldError message={errors.currentDate} />
              </div>
            </>
          ) : null}

          <div>
            <label className={labelClass} htmlFor="la-result">
              {isChinese ? 'Your Chinese lunar age' : 'Your Hijri age'}
            </label>
            <input
              id="la-result"
              className={readonlyClass}
              value={resultAgeDisplay}
              readOnly
              aria-readonly="true"
              aria-live="polite"
              tabIndex={0}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
