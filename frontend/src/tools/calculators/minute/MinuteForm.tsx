'use client';

import type { ReactNode } from 'react';
import {
  MAX_ADD_ROWS,
  MIN_ADD_ROWS,
  MODE_OPTIONS,
  createEntry,
  type ConvertField,
  type MinuteFieldErrors,
  type MinuteInput,
  type MinuteMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

interface Props {
  input: MinuteInput;
  errors: MinuteFieldErrors;
  onChange: (next: MinuteInput) => void;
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

function UnitField({
  id,
  label,
  hint,
  value,
  error,
  onEdit,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  error?: string;
  onEdit: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={inputClass}
        inputMode="decimal"
        value={value}
        onChange={(e) => onEdit(e.target.value)}
        aria-invalid={Boolean(error)}
      />
      {hint ? (
        <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p>
      ) : null}
      <FieldError message={error} />
    </div>
  );
}

export function MinuteForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<MinuteInput>) =>
    onChange({ ...input, ...patch });

  const editConvert = (field: ConvertField, patch: Partial<MinuteInput>) => {
    set({ ...patch, lastEdited: field });
  };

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

  const addRow = () => {
    if (input.entries.length >= MAX_ADD_ROWS) return;
    set({ entries: [...input.entries, createEntry('', '', '')] });
  };

  const removeRow = (id: string) => {
    if (input.entries.length <= MIN_ADD_ROWS) return;
    set({ entries: input.entries.filter((e) => e.id !== id) });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Convert minutes and other units (seconds canonical), or add multiple
        HMS durations. Month/year results use average durations.
      </p>

      <Section
        title="Calculator mode"
        open={input.modeOpen}
        onToggle={() => set({ modeOpen: !input.modeOpen })}
      >
        <fieldset className="space-y-2">
          <legend className="sr-only">Mode</legend>
          {MODE_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="size-4 border-border"
                name="minute-mode"
                value={opt.value}
                checked={input.mode === opt.value}
                onChange={() => set({ mode: opt.value as MinuteMode })}
              />
              {opt.label}
            </label>
          ))}
        </fieldset>
      </Section>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {input.mode === 'convert' ? (
        <>
          <Section
            title="Time in other units"
            open={input.convertOpen}
            onToggle={() => set({ convertOpen: !input.convertOpen })}
          >
            <div className="grid grid-cols-3 gap-2">
              <UnitField
                id="mn-h"
                label="Hours"
                value={input.hours}
                error={errors.hours}
                onEdit={(v) => editConvert('hms', { hours: v })}
              />
              <UnitField
                id="mn-mp"
                label="Minutes"
                value={input.minutesPart}
                error={errors.minutesPart}
                onEdit={(v) => editConvert('hms', { minutesPart: v })}
              />
              <UnitField
                id="mn-sp"
                label="Seconds"
                value={input.secondsPart}
                error={errors.secondsPart}
                onEdit={(v) => editConvert('hms', { secondsPart: v })}
              />
            </div>
            <UnitField
              id="mn-sec"
              label="Seconds (total)"
              value={input.seconds}
              error={errors.seconds}
              onEdit={(v) => editConvert('seconds', { seconds: v })}
            />
            <UnitField
              id="mn-hr"
              label="Hours (decimal)"
              value={input.hoursScalar}
              error={errors.hoursScalar ?? errors.hours}
              onEdit={(v) => editConvert('hours', { hoursScalar: v })}
            />
            <UnitField
              id="mn-days"
              label="Days"
              value={input.days}
              error={errors.days}
              onEdit={(v) => editConvert('days', { days: v })}
            />
            <UnitField
              id="mn-weeks"
              label="Weeks"
              value={input.weeks}
              error={errors.weeks}
              onEdit={(v) => editConvert('weeks', { weeks: v })}
            />
            <UnitField
              id="mn-months"
              label="Months (average)"
              hint="≈ 30.436875 days — not a calendar month"
              value={input.months}
              error={errors.months}
              onEdit={(v) => editConvert('months', { months: v })}
            />
            <UnitField
              id="mn-years"
              label="Years (average)"
              hint="≈ 365.2425 days — not a calendar year"
              value={input.years}
              error={errors.years}
              onEdit={(v) => editConvert('years', { years: v })}
            />
          </Section>

          <Section
            title="Time in minutes"
            open={input.minutesCardOpen}
            onToggle={() => set({ minutesCardOpen: !input.minutesCardOpen })}
          >
            <UnitField
              id="mn-min"
              label="Minutes"
              value={input.minutes}
              error={errors.minutes}
              onEdit={(v) => editConvert('minutes', { minutes: v })}
            />
          </Section>
        </>
      ) : (
        <Section
          title="Add durations"
          open={input.addOpen}
          onToggle={() => set({ addOpen: !input.addOpen })}
        >
          {input.entries.map((entry, index) => (
            <div key={entry.id} className={sectionClass}>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold text-accent">
                  Time {index + 1}
                </p>
                <button
                  type="button"
                  className="text-xs font-medium text-destructive underline-offset-2 hover:underline disabled:opacity-40"
                  onClick={() => removeRow(entry.id)}
                  disabled={input.entries.length <= MIN_ADD_ROWS}
                >
                  Remove
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <UnitField
                  id={`${entry.id}-h`}
                  label="Hours"
                  value={entry.hours}
                  error={errors[`${entry.id}-hours`]}
                  onEdit={(v) => updateEntry(entry.id, { hours: v })}
                />
                <UnitField
                  id={`${entry.id}-m`}
                  label="Minutes"
                  value={entry.minutes}
                  error={errors[`${entry.id}-minutes`]}
                  onEdit={(v) => updateEntry(entry.id, { minutes: v })}
                />
                <UnitField
                  id={`${entry.id}-s`}
                  label="Seconds"
                  value={entry.seconds}
                  error={errors[`${entry.id}-seconds`]}
                  onEdit={(v) => updateEntry(entry.id, { seconds: v })}
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            className="h-11 w-full rounded-xl border border-dashed border-border text-sm font-medium text-accent hover:bg-muted/40 disabled:opacity-40"
            onClick={addRow}
            disabled={input.entries.length >= MAX_ADD_ROWS}
          >
            + Add another time
          </button>
        </Section>
      )}
    </div>
  );
}
