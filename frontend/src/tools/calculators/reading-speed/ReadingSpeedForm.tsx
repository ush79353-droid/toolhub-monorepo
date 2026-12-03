'use client';

import {
  DEFAULT_PAGES_READ,
  DEFAULT_WORDS_READ,
  type PageSpeedUnit,
  type ReadingMethod,
  type ReadingSpeedFieldErrors,
  type ReadingSpeedInput,
  type ReadingSpeedResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';
const radioCard =
  'flex cursor-pointer items-start gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors';

interface Props {
  input: ReadingSpeedInput;
  errors: ReadingSpeedFieldErrors;
  result: ReadingSpeedResult | null;
  onChange: (next: ReadingSpeedInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ReadingSpeedForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ReadingSpeedInput>) =>
    onChange({ ...input, ...patch });

  const setMethod = (method: ReadingMethod) => {
    const patch: Partial<ReadingSpeedInput> = { method };
    // Swap measured amount when leaving the other method's default sample.
    if (method === 'page' && input.amountRead === String(DEFAULT_WORDS_READ)) {
      patch.amountRead = String(DEFAULT_PAGES_READ);
    }
    if (method === 'word' && input.amountRead === String(DEFAULT_PAGES_READ)) {
      patch.amountRead = String(DEFAULT_WORDS_READ);
    }
    set(patch);
  };

  const isPage = input.method === 'page';

  return (
    <div className="space-y-5">
      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Daily reading time
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Habit day used to project pages/words per day and books per year.
          </p>
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}

        <div className={sectionClass}>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="rs-daily-h">
                Hours
              </label>
              <div className="relative">
                <input
                  id="rs-daily-h"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-12`}
                  value={input.dailyHours}
                  onChange={(e) => set({ dailyHours: e.target.value })}
                  aria-invalid={Boolean(errors.dailyTime)}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
                  hrs
                </span>
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="rs-daily-m">
                Minutes
              </label>
              <div className="relative">
                <input
                  id="rs-daily-m"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-12`}
                  value={input.dailyMinutes}
                  onChange={(e) => set({ dailyMinutes: e.target.value })}
                  aria-invalid={Boolean(errors.dailyTime)}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
                  min
                </span>
              </div>
            </div>
          </div>
          <FieldError message={errors.dailyTime} />
        </div>

        <div className={sectionClass}>
          <label className={labelClass} htmlFor="rs-avg">
            {isPage ? 'Average pages per book' : 'Average words per book'}
          </label>
          <div className="relative">
            <input
              id="rs-avg"
              type="text"
              inputMode="numeric"
              className={`${inputClass} pr-16`}
              value={
                isPage ? input.averagePagesPerBook : input.averageWordsPerBook
              }
              onChange={(e) =>
                set(
                  isPage
                    ? { averagePagesPerBook: e.target.value }
                    : { averageWordsPerBook: e.target.value }
                )
              }
              aria-invalid={Boolean(errors.averageBookLength)}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
              /book
            </span>
          </div>
          <FieldError message={errors.averageBookLength} />
        </div>

        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">Method</p>
          <div
            className="mt-2 space-y-2"
            role="radiogroup"
            aria-label="Reading method"
          >
            {(
              [
                ['page', 'Page-reading time'],
                ['word', 'Word-reading time'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className={`${radioCard} ${
                  input.method === value
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  className="mt-1"
                  name="rs-method"
                  checked={input.method === value}
                  onChange={() => setMethod(value)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">
            Timed reading sample
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Measure speed from how much you read in a timed session (required
            for a valid pages/min or words/min result).
          </p>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="rs-amount">
                {isPage ? 'Pages read' : 'Words read'}
              </label>
              <input
                id="rs-amount"
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={input.amountRead}
                onChange={(e) => set({ amountRead: e.target.value })}
                aria-invalid={Boolean(errors.amountRead)}
              />
              <FieldError message={errors.amountRead} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass} htmlFor="rs-sess-h">
                  Session hours
                </label>
                <input
                  id="rs-sess-h"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.sessionHours}
                  onChange={(e) => set({ sessionHours: e.target.value })}
                  aria-invalid={Boolean(errors.sessionTime)}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="rs-sess-m">
                  Session minutes
                </label>
                <input
                  id="rs-sess-m"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.sessionMinutes}
                  onChange={(e) => set({ sessionMinutes: e.target.value })}
                  aria-invalid={Boolean(errors.sessionTime)}
                />
              </div>
            </div>
            <FieldError message={errors.sessionTime} />
          </div>
        </div>
      </div>

      <div className={cardClass} aria-live="polite">
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Reading speed
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Results update automatically from your timed sample and daily habit.
          </p>
        </div>
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="rs-speed">
                Reading speed
              </label>
              <div className="flex gap-2">
                <input
                  id="rs-speed"
                  type="text"
                  className={outputClass}
                  value={
                    result
                      ? String(
                          Math.round(result.readingSpeedDisplay * 10_000) /
                            10_000
                        )
                      : ''
                  }
                  placeholder="—"
                  readOnly
                  tabIndex={0}
                />
                {isPage ? (
                  <select
                    className={`${inputClass} max-w-[9.5rem]`}
                    value={input.pageSpeedUnit}
                    aria-label="Reading speed unit"
                    onChange={(e) =>
                      set({
                        pageSpeedUnit: e.target.value as PageSpeedUnit,
                      })
                    }
                  >
                    <option value="pages-per-minute">pages/min</option>
                    <option value="pages-per-hour">pages/hr</option>
                  </select>
                ) : (
                  <span className="flex h-11 min-w-[6.5rem] items-center justify-center rounded-lg border border-border bg-muted/30 px-3 text-xs font-medium text-muted-foreground">
                    words/min
                  </span>
                )}
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="rs-per-day">
                {isPage ? 'Pages read' : 'Words read'}
              </label>
              <div className="relative">
                <input
                  id="rs-per-day"
                  type="text"
                  className={`${outputClass} pr-14`}
                  value={
                    result
                      ? result.amountReadPerDay.toLocaleString('en-US', {
                          maximumFractionDigits: 2,
                        })
                      : ''
                  }
                  placeholder="—"
                  readOnly
                  tabIndex={0}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
                  /day
                </span>
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="rs-books">
                Books read
              </label>
              <div className="relative">
                <input
                  id="rs-books"
                  type="text"
                  className={`${outputClass} pr-12`}
                  value={
                    result
                      ? result.booksPerYear.toLocaleString('en-US', {
                          maximumFractionDigits: 2,
                        })
                      : ''
                  }
                  placeholder="—"
                  readOnly
                  tabIndex={0}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
                  /yr
                </span>
              </div>
            </div>
          </div>
        </div>
        {result ? (
          <>
            <p className="text-xs text-muted-foreground">{result.modelNote}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
