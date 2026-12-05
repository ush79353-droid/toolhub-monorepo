'use client';

import type { ReactNode } from 'react';
import {
  CONVERTER_OPTIONS,
  ROW_COUNT_OPTIONS,
  resizeEntries,
  type ConverterMode,
  type HoursAndMinutesFieldErrors,
  type HoursAndMinutesInput,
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
  input: HoursAndMinutesInput;
  errors: HoursAndMinutesFieldErrors;
  totalHours: number | null;
  totalMinutes: number | null;
  onChange: (next: HoursAndMinutesInput) => void;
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

export function HoursAndMinutesForm({
  input,
  errors,
  totalHours,
  totalMinutes,
  onChange,
}: Props) {
  const set = (patch: Partial<HoursAndMinutesInput>) =>
    onChange({ ...input, ...patch });

  const updateEntry = (
    id: string,
    patch: Partial<(typeof input.entries)[number]>
  ) => {
    set({
      entries: input.entries.map((e) =>
        e.id === id ? { ...e, ...patch } : e
      ),
    });
  };

  const onRowCount = (n: number) => {
    set({
      rowCount: n,
      entries: resizeEntries(input.entries, n),
    });
  };

  const needsAmount =
    input.converterMode !== 'hm-to-decimal';
  const needsHm = input.converterMode === 'hm-to-decimal';

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Choose how many rows to add, enter hours and minutes (0–59) per row, and
        watch the total update automatically. Empty fields count as zero.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="hm-row-count">
          Number of rows
        </label>
        <select
          id="hm-row-count"
          className={inputClass}
          value={input.rowCount}
          onChange={(e) => onRowCount(Number(e.target.value))}
        >
          {ROW_COUNT_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      {input.entries.map((entry, index) => {
        const hKey = `${entry.id}-hours`;
        const mKey = `${entry.id}-minutes`;
        return (
          <div key={entry.id} className={sectionClass}>
            <p className="mb-3 text-sm font-semibold text-accent">
              Time {index + 1}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={labelClass} htmlFor={hKey}>
                  Hours
                </label>
                <input
                  id={hKey}
                  className={inputClass}
                  inputMode="numeric"
                  value={entry.hours}
                  onChange={(e) =>
                    updateEntry(entry.id, { hours: e.target.value })
                  }
                  aria-invalid={Boolean(errors[hKey])}
                />
                <FieldError message={errors[hKey]} />
              </div>
              <div>
                <label className={labelClass} htmlFor={mKey}>
                  Minutes
                </label>
                <input
                  id={mKey}
                  className={inputClass}
                  inputMode="numeric"
                  value={entry.minutes}
                  onChange={(e) =>
                    updateEntry(entry.id, { minutes: e.target.value })
                  }
                  aria-invalid={Boolean(errors[mKey])}
                />
                <FieldError message={errors[mKey]} />
              </div>
            </div>
          </div>
        );
      })}

      <div className={sectionClass} aria-live="polite">
        <p className="mb-3 text-sm font-semibold text-accent">Total</p>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className={labelClass} htmlFor="hm-total-hours">
              Hours
            </label>
            <input
              id="hm-total-hours"
              className={readonlyClass}
              value={totalHours == null ? '—' : String(totalHours)}
              readOnly
              aria-readonly="true"
              tabIndex={0}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="hm-total-minutes">
              Minutes
            </label>
            <input
              id="hm-total-minutes"
              className={readonlyClass}
              value={totalMinutes == null ? '—' : String(totalMinutes)}
              readOnly
              aria-readonly="true"
              tabIndex={0}
            />
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {totalHours == null || totalMinutes == null
            ? 'Fix input errors to refresh the total.'
            : `${totalHours} hrs | ${totalMinutes} min`}
        </p>
      </div>

      <Section
        title="Converter"
        open={input.converterOpen}
        onToggle={() => set({ converterOpen: !input.converterOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="hm-conv-mode">
            Conversion
          </label>
          <select
            id="hm-conv-mode"
            className={inputClass}
            value={input.converterMode}
            onChange={(e) =>
              set({ converterMode: e.target.value as ConverterMode })
            }
          >
            {CONVERTER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {needsHm ? (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass} htmlFor="hm-conv-h">
                Hours
              </label>
              <input
                id="hm-conv-h"
                className={inputClass}
                inputMode="numeric"
                value={input.converterHours}
                onChange={(e) => set({ converterHours: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="hm-conv-m">
                Minutes
              </label>
              <input
                id="hm-conv-m"
                className={inputClass}
                inputMode="numeric"
                value={input.converterMinutes}
                onChange={(e) => set({ converterMinutes: e.target.value })}
              />
            </div>
          </div>
        ) : null}

        {needsAmount ? (
          <div>
            <label className={labelClass} htmlFor="hm-conv-amt">
              {input.converterMode === 'decimal-to-hm'
                ? 'Decimal hours'
                : 'Amount'}
            </label>
            <input
              id="hm-conv-amt"
              className={inputClass}
              inputMode="decimal"
              value={input.converterAmount}
              onChange={(e) => set({ converterAmount: e.target.value })}
            />
          </div>
        ) : null}

        <FieldError message={errors.converter} />
      </Section>
    </div>
  );
}
