'use client';

import type { ReactNode } from 'react';
import {
  MAX_TIME_ENTRIES,
  MIN_TIME_ENTRIES,
  RESULT_FORMAT_OPTIONS,
  createTimeEntry,
  type AddTimeFieldErrors,
  type AddTimeInput,
  type ResultFormat,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

interface Props {
  input: AddTimeInput;
  errors: AddTimeFieldErrors;
  onChange: (next: AddTimeInput) => void;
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

export function AddTimeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<AddTimeInput>) =>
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

  const clearRow = (id: string) => {
    updateEntry(id, { hours: '0', minutes: '0', seconds: '0' });
  };

  const removeRow = (id: string) => {
    if (input.entries.length <= MIN_TIME_ENTRIES) return;
    set({ entries: input.entries.filter((e) => e.id !== id) });
  };

  const addRow = () => {
    if (input.entries.length >= MAX_TIME_ENTRIES) return;
    set({ entries: [...input.entries, createTimeEntry('0', '0', '0')] });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Add duration rows (hours, minutes, seconds). Totals use integer seconds
        and do not wrap at 24 hours. Values like 90 minutes are accepted and
        normalized.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {input.entries.map((entry, index) => {
        const prefix = `entry-${entry.id}`;
        return (
          <div key={entry.id} className={sectionClass}>
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-accent">
                Time {index + 1}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="text-xs font-medium text-muted-foreground underline-offset-2 hover:underline"
                  onClick={() => clearRow(entry.id)}
                >
                  Clear row
                </button>
                <button
                  type="button"
                  className="text-xs font-medium text-destructive underline-offset-2 hover:underline disabled:opacity-40"
                  onClick={() => removeRow(entry.id)}
                  disabled={input.entries.length <= MIN_TIME_ENTRIES}
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className={labelClass} htmlFor={`${prefix}-h`}>
                  Hours
                </label>
                <input
                  id={`${prefix}-h`}
                  className={inputClass}
                  inputMode="decimal"
                  value={entry.hours}
                  onChange={(e) =>
                    updateEntry(entry.id, { hours: e.target.value })
                  }
                  aria-invalid={Boolean(errors[`${prefix}-hours`])}
                />
                <FieldError message={errors[`${prefix}-hours`]} />
              </div>
              <div>
                <label className={labelClass} htmlFor={`${prefix}-m`}>
                  Minutes
                </label>
                <input
                  id={`${prefix}-m`}
                  className={inputClass}
                  inputMode="decimal"
                  value={entry.minutes}
                  onChange={(e) =>
                    updateEntry(entry.id, { minutes: e.target.value })
                  }
                  aria-invalid={Boolean(errors[`${prefix}-minutes`])}
                />
                <FieldError message={errors[`${prefix}-minutes`]} />
              </div>
              <div>
                <label className={labelClass} htmlFor={`${prefix}-s`}>
                  Seconds
                </label>
                <input
                  id={`${prefix}-s`}
                  className={inputClass}
                  inputMode="decimal"
                  value={entry.seconds}
                  onChange={(e) =>
                    updateEntry(entry.id, { seconds: e.target.value })
                  }
                  aria-invalid={Boolean(errors[`${prefix}-seconds`])}
                />
                <FieldError message={errors[`${prefix}-seconds`]} />
              </div>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        className="h-11 w-full rounded-xl border border-dashed border-border text-sm font-medium text-accent hover:bg-muted/40 disabled:opacity-40"
        onClick={addRow}
        disabled={input.entries.length >= MAX_TIME_ENTRIES}
      >
        + Add another time
      </button>

      <div>
        <label className={labelClass} htmlFor="at-format">
          Result format
        </label>
        <select
          id="at-format"
          className={inputClass}
          value={input.resultFormat}
          onChange={(e) =>
            set({ resultFormat: e.target.value as ResultFormat })
          }
        >
          {RESULT_FORMAT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <Section
        title="Unit converter (optional)"
        open={input.advancedOpen}
        onToggle={() => set({ advancedOpen: !input.advancedOpen })}
      >
        <div className="grid gap-2 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="at-conv-amt">
              Amount
            </label>
            <input
              id="at-conv-amt"
              className={inputClass}
              inputMode="decimal"
              value={input.convertAmount}
              onChange={(e) => set({ convertAmount: e.target.value })}
            />
            <FieldError message={errors.convertAmount} />
          </div>
          <div>
            <label className={labelClass} htmlFor="at-conv-from">
              From
            </label>
            <select
              id="at-conv-from"
              className={inputClass}
              value={input.convertFrom}
              onChange={(e) =>
                set({
                  convertFrom: e.target.value as AddTimeInput['convertFrom'],
                })
              }
            >
              <option value="hours">Hours</option>
              <option value="minutes">Minutes</option>
              <option value="seconds">Seconds</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="at-conv-to">
              To
            </label>
            <select
              id="at-conv-to"
              className={inputClass}
              value={input.convertTo}
              onChange={(e) =>
                set({
                  convertTo: e.target.value as AddTimeInput['convertTo'],
                })
              }
            >
              <option value="hours">Hours</option>
              <option value="minutes">Minutes</option>
              <option value="seconds">Seconds</option>
            </select>
          </div>
        </div>
      </Section>
    </div>
  );
}
