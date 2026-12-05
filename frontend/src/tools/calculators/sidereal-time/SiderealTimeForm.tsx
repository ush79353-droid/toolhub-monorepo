'use client';

import type { ReactNode } from 'react';
import {
  SIDEREAL_MODE_OPTIONS,
  type SiderealMode,
  type SiderealTimeFieldErrors,
  type SiderealTimeInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: SiderealTimeInput;
  errors: SiderealTimeFieldErrors;
  onChange: (next: SiderealTimeInput) => void;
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

export function SiderealTimeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<SiderealTimeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Calculate sidereal time from a date, time, and geographic location.
        Convert between solar time context and sidereal time for astronomical
        observations. UTC is used as a UT1 approximation.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Calculation mode"
        open={input.settingsOpen}
        onToggle={() => set({ settingsOpen: !input.settingsOpen })}
      >
        <fieldset className="space-y-2">
          <legend className="sr-only">Sidereal time mode</legend>
          {SIDEREAL_MODE_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-0.5 size-4 border-border"
                name="sidereal-mode"
                value={opt.value}
                checked={input.mode === opt.value}
                onChange={() => set({ mode: opt.value as SiderealMode })}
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
      </Section>

      <div>
        <label className={labelClass} htmlFor="st-date">
          Date
        </label>
        <input
          id="st-date"
          type="date"
          className={inputClass}
          value={input.date}
          min="1600-01-01"
          max="2499-12-31"
          onChange={(e) => set({ date: e.target.value })}
          aria-invalid={Boolean(errors.date)}
        />
        <FieldError message={errors.date} />
      </div>

      <div>
        <label className={labelClass} htmlFor="st-time">
          Time
        </label>
        <input
          id="st-time"
          type="time"
          step="1"
          className={inputClass}
          value={input.time.length === 5 ? input.time : input.time.slice(0, 5)}
          onChange={(e) => set({ time: e.target.value })}
          aria-invalid={Boolean(errors.time)}
        />
        <p className={hintClass}>Local clock time for the selected UTC offset.</p>
        <FieldError message={errors.time} />
      </div>

      <div>
        <label className={labelClass} htmlFor="st-offset">
          UTC offset (hours)
        </label>
        <input
          id="st-offset"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.utcOffset}
          placeholder="0"
          onChange={(e) => set({ utcOffset: e.target.value })}
          aria-invalid={Boolean(errors.utcOffset)}
        />
        <p className={hintClass}>
          East of UTC is positive (e.g. +5.5). Applied before Julian Date.
        </p>
        <FieldError message={errors.utcOffset} />
      </div>

      <div>
        <label className={labelClass} htmlFor="st-lon">
          Longitude (°)
        </label>
        <input
          id="st-lon"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.longitude}
          placeholder="0"
          onChange={(e) => set({ longitude: e.target.value })}
          aria-invalid={Boolean(errors.longitude)}
        />
        <p className={hintClass}>
          −180 to +180, east positive. Use 0 for Greenwich-only modes.
        </p>
        <FieldError message={errors.longitude} />
      </div>

      <div>
        <label className={labelClass} htmlFor="st-lat">
          Latitude (°)
        </label>
        <input
          id="st-lat"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.latitude}
          placeholder="0"
          onChange={(e) => set({ latitude: e.target.value })}
          aria-invalid={Boolean(errors.latitude)}
        />
        <p className={hintClass}>
          Optional display (−90 to +90). Not required for GMST/LMST/GAST.
        </p>
        <FieldError message={errors.latitude} />
      </div>

      <div>
        <label className={labelClass} htmlFor="st-ra">
          Right ascension (hours, optional)
        </label>
        <input
          id="st-ra"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.rightAscension}
          placeholder="e.g. 5.5"
          onChange={(e) => set({ rightAscension: e.target.value })}
          aria-invalid={Boolean(errors.rightAscension)}
        />
        <p className={hintClass}>
          If set, shows hour angle HA = LMST − RA (normalized 0–24 h).
        </p>
        <FieldError message={errors.rightAscension} />
      </div>
    </div>
  );
}
