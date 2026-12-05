'use client';

import type { ReactNode } from 'react';
import {
  MODE_OPTIONS,
  type CalculationMode,
  type TimeCalculatorFieldErrors,
  type TimeCalculatorInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';

interface Props {
  input: TimeCalculatorInput;
  errors: TimeCalculatorFieldErrors;
  onChange: (next: TimeCalculatorInput) => void;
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

function HmsFields({
  title,
  hKey,
  mKey,
  sKey,
  h,
  m,
  s,
  errors,
  onH,
  onM,
  onS,
}: {
  title: string;
  hKey: string;
  mKey: string;
  sKey: string;
  h: string;
  m: string;
  s: string;
  errors: TimeCalculatorFieldErrors;
  onH: (v: string) => void;
  onM: (v: string) => void;
  onS: (v: string) => void;
}) {
  return (
    <div className={sectionClass}>
      <p className="mb-3 text-sm font-semibold text-accent">{title}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {(
          [
            ['Hours', 'hrs', hKey, h, onH, errors[`${hKey}`]],
            ['Minutes', 'min', mKey, m, onM, errors[`${mKey}`]],
            ['Seconds', 'sec', sKey, s, onS, errors[`${sKey}`]],
          ] as const
        ).map(([label, suf, id, val, onChange, err]) => (
          <div key={id}>
            <label className={labelClass} htmlFor={`tc-${id}`}>
              {label}
            </label>
            <div className="relative">
              <input
                id={`tc-${id}`}
                type="text"
                inputMode="numeric"
                className={`${inputClass} pr-12`}
                value={val}
                placeholder="0"
                onChange={(e) => onChange(e.target.value)}
                aria-invalid={Boolean(err)}
              />
              <span className={suffixClass}>{suf}</span>
            </div>
            <FieldError message={err} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TimeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<TimeCalculatorInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Add, subtract, multiply, or divide time durations—or calculate
        differences between dates/times and clock times. Duration math uses
        integer seconds.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Calculation mode"
        open={input.modeOpen}
        onToggle={() => set({ modeOpen: !input.modeOpen })}
      >
        <label className={labelClass} htmlFor="tc-mode">
          Mode
        </label>
        <select
          id="tc-mode"
          className={inputClass}
          value={input.mode}
          onChange={(e) =>
            set({ mode: e.target.value as CalculationMode })
          }
        >
          {MODE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </Section>

      {input.mode === 'add' ? (
        <>
          <HmsFields
            title="Time 1"
            hKey="a1h"
            mKey="a1m"
            sKey="a1s"
            h={input.a1h}
            m={input.a1m}
            s={input.a1s}
            errors={errors}
            onH={(v) => set({ a1h: v })}
            onM={(v) => set({ a1m: v })}
            onS={(v) => set({ a1s: v })}
          />
          <HmsFields
            title="Time 2"
            hKey="a2h"
            mKey="a2m"
            sKey="a2s"
            h={input.a2h}
            m={input.a2m}
            s={input.a2s}
            errors={errors}
            onH={(v) => set({ a2h: v })}
            onM={(v) => set({ a2m: v })}
            onS={(v) => set({ a2s: v })}
          />
        </>
      ) : null}

      {input.mode === 'subtract' ? (
        <>
          <HmsFields
            title="Time 1"
            hKey="s1h"
            mKey="s1m"
            sKey="s1s"
            h={input.s1h}
            m={input.s1m}
            s={input.s1s}
            errors={errors}
            onH={(v) => set({ s1h: v })}
            onM={(v) => set({ s1m: v })}
            onS={(v) => set({ s1s: v })}
          />
          <HmsFields
            title="Time 2"
            hKey="s2h"
            mKey="s2m"
            sKey="s2s"
            h={input.s2h}
            m={input.s2m}
            s={input.s2s}
            errors={errors}
            onH={(v) => set({ s2h: v })}
            onM={(v) => set({ s2m: v })}
            onS={(v) => set({ s2s: v })}
          />
        </>
      ) : null}

      {input.mode === 'multiply' || input.mode === 'divide' ? (
        <>
          <HmsFields
            title="Duration"
            hKey="mh"
            mKey="mm"
            sKey="ms"
            h={input.mh}
            m={input.mm}
            s={input.ms}
            errors={errors}
            onH={(v) => set({ mh: v })}
            onM={(v) => set({ mm: v })}
            onS={(v) => set({ ms: v })}
          />
          <div>
            <label className={labelClass} htmlFor="tc-factor">
              {input.mode === 'multiply' ? 'Multiplier' : 'Divisor'}
            </label>
            <input
              id="tc-factor"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.factor}
              placeholder={input.mode === 'multiply' ? '3' : '2'}
              onChange={(e) => set({ factor: e.target.value })}
              aria-invalid={Boolean(errors.factor)}
            />
            <FieldError message={errors.factor} />
          </div>
        </>
      ) : null}

      {input.mode === 'date-diff' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="tc-sd">
                Start date
              </label>
              <input
                id="tc-sd"
                type="date"
                className={inputClass}
                value={input.startDate}
                onChange={(e) => set({ startDate: e.target.value })}
                aria-invalid={Boolean(errors.startDate)}
              />
              <FieldError message={errors.startDate} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tc-st">
                Start time
              </label>
              <input
                id="tc-st"
                type="time"
                className={inputClass}
                value={input.startTime}
                onChange={(e) => set({ startTime: e.target.value })}
                aria-invalid={Boolean(errors.startTime)}
              />
              <FieldError message={errors.startTime} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tc-ed">
                End date
              </label>
              <input
                id="tc-ed"
                type="date"
                className={inputClass}
                value={input.endDate}
                onChange={(e) => set({ endDate: e.target.value })}
                aria-invalid={Boolean(errors.endDate)}
              />
              <FieldError message={errors.endDate} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tc-et">
                End time
              </label>
              <input
                id="tc-et"
                type="time"
                className={inputClass}
                value={input.endTime}
                onChange={(e) => set({ endTime: e.target.value })}
                aria-invalid={Boolean(errors.endTime)}
              />
              <FieldError message={errors.endTime} />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Interpreted as UTC calendar fields (no browser-timezone shift).
          </p>
        </div>
      ) : null}

      {input.mode === 'time-to-time' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="tc-cs">
                Start time
              </label>
              <input
                id="tc-cs"
                type="time"
                className={inputClass}
                value={input.clockStart}
                onChange={(e) => set({ clockStart: e.target.value })}
                aria-invalid={Boolean(errors.clockStart)}
              />
              <FieldError message={errors.clockStart} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tc-ce">
                End time
              </label>
              <input
                id="tc-ce"
                type="time"
                className={inputClass}
                value={input.clockEnd}
                onChange={(e) => set({ clockEnd: e.target.value })}
                aria-invalid={Boolean(errors.clockEnd)}
              />
              <FieldError message={errors.clockEnd} />
            </div>
          </div>
          <label className="flex items-start gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="mt-0.5 size-4 rounded border-border"
              checked={input.nextDay}
              onChange={(e) => set({ nextDay: e.target.checked })}
            />
            <span>
              End is next day / overnight
              <span className="mt-0.5 block text-xs text-muted-foreground">
                Also auto-applies when end is earlier than start on the clock.
              </span>
            </span>
          </label>
        </div>
      ) : null}
    </div>
  );
}
