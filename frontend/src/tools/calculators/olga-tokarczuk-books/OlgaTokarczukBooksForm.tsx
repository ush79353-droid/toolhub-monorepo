'use client';

import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import { calculateDaysBetween, isValidDate } from '@/tools/calculators/week/calculation';
import {
  SORT_OPTIONS,
  SPEED_PPM,
  type DurationUnit,
  type OlgaFieldErrors,
  type OlgaReadingResult,
  type OlgaTokarczukInput,
  type ReadingMode,
  type ReadingSpeed,
  type SortOrder,
} from './types';
import { durationToDays } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const radioCard =
  'flex cursor-pointer items-start gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors';

interface Props {
  input: OlgaTokarczukInput;
  errors: OlgaFieldErrors;
  result: OlgaReadingResult | null;
  onChange: (next: OlgaTokarczukInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function previewEndDate(input: OlgaTokarczukInput): string {
  const amount = Number(input.totalDuration.trim());
  if (
    !isValidDate(input.startDate) ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    !Number.isInteger(amount)
  ) {
    return '';
  }
  const days = durationToDays(amount, input.durationUnit);
  try {
    return addDaysToIsoDate(input.startDate.trim(), days);
  } catch {
    return '';
  }
}

export function OlgaTokarczukBooksForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<OlgaTokarczukInput>) =>
    onChange({ ...input, ...patch });

  const endDateValue = result?.endDate || previewEndDate(input);

  const setSpeed = (speed: ReadingSpeed) => {
    if (input.syncPpmFromPreset) {
      set({
        readingSpeed: speed,
        pagesPerMinute: String(SPEED_PPM[speed]),
      });
    } else {
      set({ readingSpeed: speed });
    }
  };

  const onEndDateChange = (iso: string) => {
    if (!isValidDate(input.startDate) || !isValidDate(iso)) {
      return;
    }
    const days = calculateDaysBetween(input.startDate.trim(), iso.trim());
    if (days <= 0) return;
    if (input.durationUnit === 'weeks' && days % 7 === 0) {
      set({ totalDuration: String(days / 7) });
    } else {
      set({ totalDuration: String(days), durationUnit: 'days' });
    }
  };

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-3 text-sm text-sky-950"
        role="note"
      >
        Literary Nobel Prize winner Olga Tokarczuk&apos;s{' '}
        <em>The Books of Jacob</em> is finally out in English! If you want to
        catch up on her works, this calculator will let you plan your reading.
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">I have…</p>
        <div
          className="mt-2 space-y-2"
          role="radiogroup"
          aria-label="Reading preference"
        >
          {(
            [
              [
                'everything',
                'Plenty of time — I\'ll read everything!',
              ],
              ['few', 'Little time — I\'ll read a few books.'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={`${radioCard} ${
                input.readingMode === value
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                className="mt-1"
                name="ot-mode"
                checked={input.readingMode === value}
                onChange={() => set({ readingMode: value as ReadingMode })}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ot-start">
              Starting date
            </label>
            <input
              id="ot-start"
              type="date"
              className={inputClass}
              value={input.startDate}
              onChange={(e) => set({ startDate: e.target.value })}
              aria-invalid={Boolean(errors.startDate)}
            />
            <FieldError message={errors.startDate} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ot-duration">
              Total time
            </label>
            <div className="flex gap-2">
              <input
                id="ot-duration"
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={input.totalDuration}
                placeholder="15"
                onChange={(e) => set({ totalDuration: e.target.value })}
                aria-invalid={Boolean(errors.totalDuration)}
              />
              <select
                className={`${inputClass} max-w-[7.5rem]`}
                value={input.durationUnit}
                aria-label="Duration unit"
                onChange={(e) =>
                  set({ durationUnit: e.target.value as DurationUnit })
                }
              >
                <option value="days">days</option>
                <option value="weeks">weeks</option>
              </select>
            </div>
            <FieldError message={errors.totalDuration} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="ot-end">
              End date
            </label>
            <input
              id="ot-end"
              type="date"
              className={outputClass}
              value={endDateValue}
              onChange={(e) => onEndDateChange(e.target.value)}
              aria-invalid={Boolean(errors.endDate)}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              End date = start + total days (exclusive of an extra day). Editing
              the end date updates total time.
            </p>
            <FieldError message={errors.endDate} />
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          My reading speed is…
        </p>
        <div
          className="mt-2 grid grid-cols-3 gap-2"
          role="radiogroup"
          aria-label="Reading speed"
        >
          {(
            [
              ['slow', 'Slow'],
              ['average', 'Average'],
              ['fast', 'Fast'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={input.readingSpeed === value}
              className={`h-11 rounded-lg border text-sm font-medium ${
                input.readingSpeed === value
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
              onClick={() => setSpeed(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-3">
          <label className={labelClass} htmlFor="ot-ppm">
            Which means I can read…
          </label>
          <div className="relative">
            <input
              id="ot-ppm"
              type="text"
              inputMode="decimal"
              className={`${inputClass} pr-28`}
              value={input.pagesPerMinute}
              onChange={(e) =>
                set({
                  pagesPerMinute: e.target.value,
                  syncPpmFromPreset: false,
                })
              }
              aria-invalid={Boolean(errors.pagesPerMinute)}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
              pages/minute
            </span>
          </div>
          <FieldError message={errors.pagesPerMinute} />
        </div>
        <div className="mt-3">
          <label className={labelClass} htmlFor="ot-hours">
            I usually read
          </label>
          <div className="relative">
            <input
              id="ot-hours"
              type="text"
              inputMode="decimal"
              className={`${inputClass} pr-24`}
              value={input.hoursPerDay}
              onChange={(e) => set({ hoursPerDay: e.target.value })}
              aria-invalid={Boolean(errors.hoursPerDay)}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
              hours/day
            </span>
          </div>
          <FieldError message={errors.hoursPerDay} />
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ot-order">
          Order
        </label>
        <select
          id="ot-order"
          className={inputClass}
          value={input.sortOrder}
          onChange={(e) => set({ sortOrder: e.target.value as SortOrder })}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">
          Rating sorts fall back to publication year when scores are not
          bundled.
        </p>
      </div>
    </div>
  );
}
