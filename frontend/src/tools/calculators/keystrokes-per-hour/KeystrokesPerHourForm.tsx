'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { applyFactorChange, applySpeedEdit } from './validation';
import {
  DURATION_LABELS,
  SOURCE_LABELS,
  type CompareUnit,
  type DurationUnit,
  type KeystrokesPerHourFieldErrors,
  type KeystrokesPerHourInput,
  type SourceUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const checkClass = 'h-4 w-4 rounded border-border text-accent';

function FieldShell({
  error,
  children,
  trailing,
}: {
  error?: string;
  children: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
      {trailing}
    </div>
  );
}

interface Props {
  input: KeystrokesPerHourInput;
  errors: KeystrokesPerHourFieldErrors;
  onChange: (next: KeystrokesPerHourInput) => void;
}

export function KeystrokesPerHourForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<KeystrokesPerHourInput>) =>
    onChange({ ...input, ...patch });

  const editSpeed = (field: SourceUnit, raw: string) => {
    onChange(applySpeedEdit(input, field, raw));
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Convert typing speed between words per minute, keystrokes per minute,
        and keystrokes per hour. Edit any field—the others update from it.
      </p>

      {(
        [
          ['wpm', 'Words per minute', 'words/min', input.wpm],
          ['kpm', 'Keystrokes per minute', 'keystrokes/min', input.kpm],
          ['kph', 'Keystrokes per hour', 'keystrokes/hr', input.kph],
        ] as const
      ).map(([field, label, unit, value]) => (
        <div key={field}>
          <label className={labelClass} htmlFor={`kph-${field}`}>
            {label}
            {input.source === field ? (
              <span className="text-xs font-normal text-muted-foreground">
                (source)
              </span>
            ) : null}
            <InfoTooltip
              content={
                field === 'wpm'
                  ? 'Standardized words per minute.'
                  : field === 'kpm'
                    ? 'Keystrokes per minute (WPM × factor).'
                    : 'Keystrokes per hour (KPM × 60).'
              }
            />
          </label>
          <FieldShell
            error={errors[field]}
            trailing={
              <span className="pr-3 text-xs text-muted-foreground">{unit}</span>
            }
          >
            <input
              id={`kph-${field}`}
              className={inputClass}
              inputMode="decimal"
              value={value}
              onChange={(e) => editSpeed(field, e.target.value)}
              aria-invalid={Boolean(errors[field])}
            />
          </FieldShell>
          {errors[field] ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors[field]}
            </p>
          ) : null}
        </div>
      ))}

      <div className={sectionClass}>
        <p className="mb-2 text-sm font-semibold text-accent">
          Conversion settings
        </p>
        <label className={labelClass} htmlFor="kph-factor">
          Keystrokes per Word
          <InfoTooltip content="Default 5 is a standardized convention, not every word’s true length." />
        </label>
        <FieldShell error={errors.keystrokesPerWord}>
          <input
            id="kph-factor"
            className={inputClass}
            inputMode="decimal"
            value={input.keystrokesPerWord}
            onChange={(e) =>
              onChange(applyFactorChange(input, e.target.value))
            }
          />
        </FieldShell>
        {errors.keystrokesPerWord ? (
          <p className="mt-1 text-xs text-rose-600" role="alert">
            {errors.keystrokesPerWord}
          </p>
        ) : (
          <p className="mt-1 text-xs text-muted-foreground">
            Physical key presses, corrections, and modifiers may be counted
            differently by different tests.
          </p>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showEstimator}
          onChange={(e) => set({ showEstimator: e.target.checked })}
        />
        Estimate typing output
      </label>
      {input.showEstimator ? (
        <div className={`${sectionClass} grid gap-3 sm:grid-cols-3`}>
          <div>
            <label className={labelClass} htmlFor="kph-est-speed">
              Speed (KPH)
            </label>
            <FieldShell error={errors.estimateSpeedKph}>
              <input
                id="kph-est-speed"
                className={inputClass}
                inputMode="decimal"
                value={input.estimateSpeedKph}
                onChange={(e) => set({ estimateSpeedKph: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor="kph-est-dur">
              Duration
            </label>
            <FieldShell error={errors.estimateDuration}>
              <input
                id="kph-est-dur"
                className={inputClass}
                inputMode="decimal"
                value={input.estimateDuration}
                onChange={(e) => set({ estimateDuration: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor="kph-est-unit">
              Unit
            </label>
            <select
              id="kph-est-unit"
              className={selectClass}
              value={input.estimateDurationUnit}
              onChange={(e) =>
                set({
                  estimateDurationUnit: e.target.value as DurationUnit,
                })
              }
            >
              {(Object.keys(DURATION_LABELS) as DurationUnit[]).map((u) => (
                <option key={u} value={u}>
                  {DURATION_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showTimeCalc}
          onChange={(e) => set({ showTimeCalc: e.target.checked })}
        />
        How long will typing take?
      </label>
      {input.showTimeCalc ? (
        <div className={`${sectionClass} grid gap-3 sm:grid-cols-2`}>
          <div>
            <label className={labelClass} htmlFor="kph-total">
              Total keystrokes required
            </label>
            <FieldShell error={errors.totalKeystrokes}>
              <input
                id="kph-total"
                className={inputClass}
                inputMode="decimal"
                value={input.totalKeystrokes}
                onChange={(e) => set({ totalKeystrokes: e.target.value })}
              />
            </FieldShell>
            {errors.totalKeystrokes ? (
              <p className="mt-1 text-xs text-rose-600" role="alert">
                {errors.totalKeystrokes}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="kph-time-speed">
              Typing speed (KPH)
            </label>
            <FieldShell error={errors.timeCalcSpeedKph}>
              <input
                id="kph-time-speed"
                className={inputClass}
                inputMode="decimal"
                value={input.timeCalcSpeedKph}
                onChange={(e) => set({ timeCalcSpeedKph: e.target.value })}
              />
            </FieldShell>
            {errors.timeCalcSpeedKph ? (
              <p className="mt-1 text-xs text-rose-600" role="alert">
                {errors.timeCalcSpeedKph}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showCompare}
          onChange={(e) => set({ showCompare: e.target.checked })}
        />
        Compare two sessions
      </label>
      {input.showCompare ? (
        <div className={sectionClass}>
          {(
            [
              ['A', 'sessionAValue', 'sessionAUnit', input.sessionAValue, input.sessionAUnit],
              ['B', 'sessionBValue', 'sessionBUnit', input.sessionBValue, input.sessionBUnit],
            ] as const
          ).map(([label, valueKey, unitKey, value, unit]) => (
            <div key={label} className="mb-3 last:mb-0">
              <p className="mb-1 text-xs font-medium text-muted-foreground">
                Session {label}
              </p>
              <div className="flex gap-2">
                <FieldShell error={errors[valueKey]}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={value}
                    aria-label={`Session ${label} speed`}
                    onChange={(e) => set({ [valueKey]: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-28 shrink-0`}
                  value={unit}
                  onChange={(e) =>
                    set({ [unitKey]: e.target.value as CompareUnit })
                  }
                  aria-label={`Session ${label} unit`}
                >
                  {(Object.keys(SOURCE_LABELS) as SourceUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {u.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showTarget}
          onChange={(e) => set({ showTarget: e.target.checked })}
        />
        Target KPH progress
      </label>
      {input.showTarget ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="kph-target">
            Target keystrokes per hour
          </label>
          <FieldShell error={errors.targetKph}>
            <input
              id="kph-target"
              className={inputClass}
              inputMode="decimal"
              value={input.targetKph}
              onChange={(e) => set({ targetKph: e.target.value })}
            />
          </FieldShell>
        </div>
      ) : null}
    </div>
  );
}
