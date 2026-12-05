'use client';

import { convertSpeedValue } from './calculation';
import {
  READER_PPM,
  type ReaderType,
  type ReadingTimeFieldErrors,
  type ReadingTimeInput,
  type ReadingTimeResult,
  type SpeedUnit,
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
  input: ReadingTimeInput;
  errors: ReadingTimeFieldErrors;
  result: ReadingTimeResult | null;
  onChange: (next: ReadingTimeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ReadingTimeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<ReadingTimeInput>) =>
    onChange({ ...input, ...patch });

  const setReaderType = (type: ReaderType) => {
    if (type === 'custom') {
      set({ readerType: 'custom', syncSpeedFromPreset: false });
      return;
    }
    const ppm = READER_PPM[type];
    const display =
      input.readingSpeedUnit === 'pages-per-hour' ? ppm * 60 : ppm;
    set({
      readerType: type,
      readingSpeed: String(display),
      syncSpeedFromPreset: true,
    });
  };

  const onUnitChange = (unit: SpeedUnit) => {
    const n = Number(input.readingSpeed.trim());
    if (Number.isFinite(n) && n > 0) {
      const converted = convertSpeedValue(n, input.readingSpeedUnit, unit);
      set({
        readingSpeedUnit: unit,
        readingSpeed: String(Math.round(converted * 10000) / 10000),
      });
    } else {
      set({ readingSpeedUnit: unit });
    }
  };

  const onHoursChange = (raw: string) => {
    const n = Number(raw.trim());
    if (Number.isFinite(n) && n > 0) {
      set({
        dailyReadingHours: raw,
        dailyReadingMinutes: String(Math.round(n * 60 * 1000) / 1000),
      });
    } else {
      set({ dailyReadingHours: raw });
    }
  };

  const onMinutesChange = (raw: string) => {
    const n = Number(raw.trim());
    if (Number.isFinite(n) && n > 0) {
      set({
        dailyReadingMinutes: raw,
        dailyReadingHours: String(Math.round((n / 60) * 10000) / 10000),
      });
    } else {
      set({ dailyReadingMinutes: raw });
    }
  };

  return (
    <div className="space-y-5">
      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Total reading time
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            How long will it take me to finish this book?
          </p>
        </div>
        <div
          className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-3 text-sm text-sky-950"
          role="note"
        >
          Check out how long it takes to read this book.
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}

        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">Reader type</p>
          <div
            className="mt-2 space-y-2"
            role="radiogroup"
            aria-label="Reader type"
          >
            {(
              [
                ['slow', 'Slow'],
                ['average', 'Average'],
                ['quick', 'Quick'],
                ['custom', 'Enter or customize average reading speed'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className={`${radioCard} ${
                  input.readerType === value
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  className="mt-1"
                  name="rt-reader"
                  checked={input.readerType === value}
                  onChange={() => setReaderType(value)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="rt-speed">
                Average reading speed
              </label>
              <div className="flex gap-2">
                <input
                  id="rt-speed"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.readingSpeed}
                  onChange={(e) =>
                    set({
                      readingSpeed: e.target.value,
                      readerType: 'custom',
                      syncSpeedFromPreset: false,
                    })
                  }
                  aria-invalid={Boolean(errors.readingSpeed)}
                />
                <select
                  className={`${inputClass} max-w-[11rem]`}
                  value={input.readingSpeedUnit}
                  aria-label="Reading speed unit"
                  onChange={(e) =>
                    onUnitChange(e.target.value as SpeedUnit)
                  }
                >
                  <option value="pages-per-minute">pages/minute</option>
                  <option value="pages-per-hour">pages/hour</option>
                </select>
              </div>
              <FieldError message={errors.readingSpeed} />
            </div>
            <div>
              <label className={labelClass} htmlFor="rt-pages">
                Book&apos;s length
              </label>
              <div className="relative">
                <input
                  id="rt-pages"
                  type="text"
                  inputMode="numeric"
                  className={`${inputClass} pr-16`}
                  value={input.bookLength}
                  placeholder="300"
                  onChange={(e) => set({ bookLength: e.target.value })}
                  aria-invalid={Boolean(errors.bookLength)}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
                  pages
                </span>
              </div>
              <FieldError message={errors.bookLength} />
            </div>
            <div>
              <label className={labelClass} htmlFor="rt-total">
                Total reading time
              </label>
              <input
                id="rt-total"
                type="text"
                className={outputClass}
                value={result?.formattedReadingTime ?? ''}
                placeholder="—"
                readOnly
                tabIndex={0}
              />
            </div>
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Book reading duration
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            How many days will it take?
          </p>
        </div>
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="rt-hours">
                Daily reading time
              </label>
              <div className="relative">
                <input
                  id="rt-hours"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-16`}
                  value={input.dailyReadingHours}
                  onChange={(e) => onHoursChange(e.target.value)}
                  aria-invalid={Boolean(errors.dailyReadingHours)}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
                  hours
                </span>
              </div>
              <FieldError message={errors.dailyReadingHours} />
            </div>
            <div>
              <label className={labelClass} htmlFor="rt-mins">
                Daily reading
              </label>
              <div className="relative">
                <input
                  id="rt-mins"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-28`}
                  value={input.dailyReadingMinutes}
                  onChange={(e) => onMinutesChange(e.target.value)}
                  aria-invalid={Boolean(errors.dailyReadingMinutes)}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
                  minutes/day
                </span>
              </div>
              <FieldError message={errors.dailyReadingMinutes} />
            </div>
            <div>
              <label className={labelClass} htmlFor="rt-period">
                Period spent reading
              </label>
              <input
                id="rt-period"
                type="text"
                className={outputClass}
                value={result?.formattedReadingDuration ?? ''}
                placeholder="—"
                readOnly
                tabIndex={0}
              />
            </div>
          </div>
        </div>
        <div
          className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-sm text-amber-950"
          role="note"
        >
          Reading speed varies with difficulty, language, and focus. Treat
          presets as planning defaults—override them anytime.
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
