'use client';

import type { ReactNode } from 'react';
import {
  MODE_OPTIONS,
  type AmPm,
  type CalculationMode,
  type ClockFormat,
  type TimeDifferenceFieldErrors,
  type TimeDifferenceInput,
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
  input: TimeDifferenceInput;
  errors: TimeDifferenceFieldErrors;
  tip: string;
  onChange: (next: TimeDifferenceInput) => void;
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
  errors: TimeDifferenceFieldErrors;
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
            ['Hours', 'hrs', hKey, h, onH],
            ['Minutes', 'min', mKey, m, onM],
            ['Seconds', 'sec', sKey, s, onS],
          ] as const
        ).map(([label, suf, id, val, onChange]) => (
          <div key={id}>
            <label className={labelClass} htmlFor={`td-${id}`}>
              {label}
            </label>
            <div className="relative">
              <input
                id={`td-${id}`}
                type="text"
                inputMode="numeric"
                className={`${inputClass} pr-12`}
                value={val}
                placeholder="0"
                onChange={(e) => onChange(e.target.value)}
                aria-invalid={Boolean(errors[id])}
              />
              <span className={suffixClass}>{suf}</span>
            </div>
            <FieldError message={errors[id]} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TimeDifferenceForm({
  input,
  errors,
  tip,
  onChange,
}: Props) {
  const set = (patch: Partial<TimeDifferenceInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Compare two durations, clock times, or date–times. Duration math uses
        integer seconds; absolute mode never silently reverses input order.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Calculation mode"
        open={input.modeOpen}
        onToggle={() => set({ modeOpen: !input.modeOpen })}
      >
        <label className={labelClass} htmlFor="td-mode">
          Mode
        </label>
        <select
          id="td-mode"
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

      {input.mode === 'absolute' || input.mode === 'signed' ? (
        <>
          <HmsFields
            title="Time 1"
            hKey="t1h"
            mKey="t1m"
            sKey="t1s"
            h={input.t1h}
            m={input.t1m}
            s={input.t1s}
            errors={errors}
            onH={(v) => set({ t1h: v })}
            onM={(v) => set({ t1m: v })}
            onS={(v) => set({ t1s: v })}
          />
          <HmsFields
            title="Time 2"
            hKey="t2h"
            mKey="t2m"
            sKey="t2s"
            h={input.t2h}
            m={input.t2m}
            s={input.t2s}
            errors={errors}
            onH={(v) => set({ t2h: v })}
            onM={(v) => set({ t2m: v })}
            onS={(v) => set({ t2s: v })}
          />
        </>
      ) : null}

      {input.mode === 'clock' ? (
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="td-fmt">
              Clock format
            </label>
            <select
              id="td-fmt"
              className={inputClass}
              value={input.clockFormat}
              onChange={(e) =>
                set({ clockFormat: e.target.value as ClockFormat })
              }
            >
              <option value="24h">24-hour</option>
              <option value="12h">12-hour (AM/PM)</option>
            </select>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="td-cs">
                Start time
              </label>
              {input.clockFormat === '24h' ? (
                <input
                  id="td-cs"
                  type="time"
                  className={inputClass}
                  value={input.clockStart}
                  onChange={(e) => set({ clockStart: e.target.value })}
                  aria-invalid={Boolean(errors.clockStart)}
                />
              ) : (
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <input
                    id="td-cs"
                    type="text"
                    inputMode="numeric"
                    className={inputClass}
                    value={input.clockStart}
                    placeholder="10:30"
                    onChange={(e) => set({ clockStart: e.target.value })}
                    aria-invalid={Boolean(errors.clockStart)}
                  />
                  <select
                    className={inputClass}
                    value={input.startPeriod}
                    aria-label="Start AM/PM"
                    onChange={(e) =>
                      set({ startPeriod: e.target.value as AmPm })
                    }
                  >
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </div>
              )}
              <FieldError message={errors.clockStart} />
            </div>
            <div>
              <label className={labelClass} htmlFor="td-ce">
                End time
              </label>
              {input.clockFormat === '24h' ? (
                <input
                  id="td-ce"
                  type="time"
                  className={inputClass}
                  value={input.clockEnd}
                  onChange={(e) => set({ clockEnd: e.target.value })}
                  aria-invalid={Boolean(errors.clockEnd)}
                />
              ) : (
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <input
                    id="td-ce"
                    type="text"
                    inputMode="numeric"
                    className={inputClass}
                    value={input.clockEnd}
                    placeholder="2:15"
                    onChange={(e) => set({ clockEnd: e.target.value })}
                    aria-invalid={Boolean(errors.clockEnd)}
                  />
                  <select
                    className={inputClass}
                    value={input.endPeriod}
                    aria-label="End AM/PM"
                    onChange={(e) =>
                      set({ endPeriod: e.target.value as AmPm })
                    }
                  >
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </div>
              )}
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

      {input.mode === 'date-time' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="td-sd">
                Start date
              </label>
              <input
                id="td-sd"
                type="date"
                className={inputClass}
                value={input.startDate}
                onChange={(e) => set({ startDate: e.target.value })}
                aria-invalid={Boolean(errors.startDate)}
              />
              <FieldError message={errors.startDate} />
            </div>
            <div>
              <label className={labelClass} htmlFor="td-st">
                Start time
              </label>
              <input
                id="td-st"
                type="time"
                className={inputClass}
                value={input.startTime}
                onChange={(e) => set({ startTime: e.target.value })}
                aria-invalid={Boolean(errors.startTime)}
              />
              <FieldError message={errors.startTime} />
            </div>
            <div>
              <label className={labelClass} htmlFor="td-ed">
                End date
              </label>
              <input
                id="td-ed"
                type="date"
                className={inputClass}
                value={input.endDate}
                onChange={(e) => set({ endDate: e.target.value })}
                aria-invalid={Boolean(errors.endDate)}
              />
              <FieldError message={errors.endDate} />
            </div>
            <div>
              <label className={labelClass} htmlFor="td-et">
                End time
              </label>
              <input
                id="td-et"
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

      <div
        className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-3 text-sm text-sky-950"
        role="note"
      >
        {tip}
      </div>
    </div>
  );
}
