'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  MODE_LABELS,
  TIME_ENTRY_LABELS,
  WATTAGE_CLASS_LABELS,
  WATTAGE_PRESETS,
  type ConversionMode,
  type MicrowaveFieldErrors,
  type MicrowaveWattageInput,
  type MicrowaveWattageResult,
  type TimeEntryMode,
  type WattagePreset,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

function WattageFields({
  idPrefix,
  label,
  preset,
  custom,
  error,
  onPreset,
  onCustom,
}: {
  idPrefix: string;
  label: string;
  preset: WattagePreset;
  custom: string;
  error?: string;
  onPreset: (p: WattagePreset) => void;
  onCustom: (v: string) => void;
}) {
  return (
    <div className="space-y-3">
      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-preset`}>
          {label}
          <InfoTooltip content="Use microwave cooking output power when known—not the appliance’s electrical input rating." />
        </label>
        <select
          id={`${idPrefix}-preset`}
          className={selectClass}
          value={preset}
          onChange={(e) => onPreset(e.target.value as WattagePreset)}
        >
          {WATTAGE_PRESETS.map((w) => (
            <option key={w} value={String(w)}>
              {w.toLocaleString()} W
              {WATTAGE_CLASS_LABELS[w] ? ` · ${WATTAGE_CLASS_LABELS[w]}` : ''}
            </option>
          ))}
          <option value="custom">Custom wattage</option>
        </select>
      </div>
      {preset === 'custom' ? (
        <div>
          <label className={labelClass} htmlFor={`${idPrefix}-custom`}>
            Custom wattage
          </label>
          <FieldShell error={error}>
            <input
              id={`${idPrefix}-custom`}
              className={inputClass}
              inputMode="decimal"
              value={custom}
              onChange={(e) => onCustom(e.target.value)}
            />
            <span className="pr-3 text-xs text-muted-foreground">W</span>
          </FieldShell>
          {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
        </div>
      ) : error ? (
        <p className="text-xs text-rose-600">{error}</p>
      ) : null}
    </div>
  );
}

interface Props {
  input: MicrowaveWattageInput;
  errors: MicrowaveFieldErrors;
  result: MicrowaveWattageResult | null;
  onChange: (next: MicrowaveWattageInput) => void;
  onSwap: () => void;
}

export function MicrowaveWattageForm({
  input,
  errors,
  result: _result,
  onChange,
  onSwap,
}: Props) {
  void _result;
  const set = (patch: Partial<MicrowaveWattageInput>) =>
    onChange({ ...input, ...patch });

  const needsSourceTime = input.mode !== 'original-time';
  const needsDesiredTime =
    input.mode === 'required-wattage' || input.mode === 'original-time';
  const needsTarget = input.mode !== 'required-wattage';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {(Object.keys(MODE_LABELS) as ConversionMode[]).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => set({ mode })}
            className={`h-11 rounded-lg border px-2 text-xs font-semibold sm:text-sm ${
              input.mode === mode
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-accent hover:bg-muted/30'
            }`}
          >
            {MODE_LABELS[mode]}
          </button>
        ))}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Food label information
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Cooking instructions printed on the package.
        </p>
        <div className="mt-3 space-y-3">
          <WattageFields
            idPrefix="mw-orig"
            label="Food label microwave wattage"
            preset={input.originalPreset}
            custom={input.originalCustom}
            error={errors.originalWattage}
            onPreset={(originalPreset) => set({ originalPreset })}
            onCustom={(originalCustom) => set({ originalCustom })}
          />

          <div>
            <label className={labelClass} htmlFor="mw-time-entry">
              Cooking time format
            </label>
            <select
              id="mw-time-entry"
              className={selectClass}
              value={input.timeEntry}
              onChange={(e) =>
                set({ timeEntry: e.target.value as TimeEntryMode })
              }
            >
              {(Object.keys(TIME_ENTRY_LABELS) as TimeEntryMode[]).map(
                (key) => (
                  <option key={key} value={key}>
                    {TIME_ENTRY_LABELS[key]}
                  </option>
                )
              )}
            </select>
          </div>

          {needsSourceTime ? (
            <>
              {input.timeEntry === 'min-sec' ? (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass} htmlFor="mw-min">
                      Minutes
                    </label>
                    <FieldShell error={errors.minutes}>
                      <input
                        id="mw-min"
                        className={inputClass}
                        inputMode="numeric"
                        value={input.minutes}
                        onChange={(e) => set({ minutes: e.target.value })}
                      />
                    </FieldShell>
                    {errors.minutes ? (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.minutes}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="mw-sec">
                      Seconds
                    </label>
                    <FieldShell error={errors.seconds}>
                      <input
                        id="mw-sec"
                        className={inputClass}
                        inputMode="numeric"
                        value={input.seconds}
                        onChange={(e) => set({ seconds: e.target.value })}
                      />
                    </FieldShell>
                    {errors.seconds ? (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.seconds}
                      </p>
                    ) : null}
                  </div>
                </div>
              ) : null}
              {input.timeEntry === 'total-seconds' ? (
                <div>
                  <label className={labelClass} htmlFor="mw-total">
                    Total seconds
                  </label>
                  <FieldShell error={errors.totalSeconds}>
                    <input
                      id="mw-total"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.totalSeconds}
                      onChange={(e) => set({ totalSeconds: e.target.value })}
                    />
                    <span className="pr-3 text-xs text-muted-foreground">s</span>
                  </FieldShell>
                  {errors.totalSeconds ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.totalSeconds}
                    </p>
                  ) : null}
                </div>
              ) : null}
              {input.timeEntry === 'decimal-minutes' ? (
                <div>
                  <label className={labelClass} htmlFor="mw-dec">
                    Decimal minutes
                  </label>
                  <FieldShell error={errors.decimalMinutes}>
                    <input
                      id="mw-dec"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.decimalMinutes}
                      onChange={(e) =>
                        set({ decimalMinutes: e.target.value })
                      }
                    />
                    <span className="pr-3 text-xs text-muted-foreground">
                      min
                    </span>
                  </FieldShell>
                  {errors.decimalMinutes ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.decimalMinutes}
                    </p>
                  ) : null}
                </div>
              ) : null}
              {input.timeEntry === 'mmss' ? (
                <div>
                  <label className={labelClass} htmlFor="mw-mmss">
                    Time (mm:ss)
                  </label>
                  <FieldShell error={errors.mmss}>
                    <input
                      id="mw-mmss"
                      className={inputClass}
                      value={input.mmss}
                      onChange={(e) => set({ mmss: e.target.value })}
                      placeholder="04:30"
                    />
                  </FieldShell>
                  {errors.mmss ? (
                    <p className="mt-1 text-xs text-rose-600">{errors.mmss}</p>
                  ) : null}
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      </section>

      <section className={sectionClass}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-accent">Your microwave</h3>
          {input.mode === 'convert-time' ? (
            <button
              type="button"
              onClick={onSwap}
              className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-semibold text-accent hover:bg-muted/30"
            >
              Swap microwaves
            </button>
          ) : null}
        </div>
        <div className="mt-3 space-y-3">
          {needsTarget ? (
            <WattageFields
              idPrefix="mw-tgt"
              label="Your microwave wattage"
              preset={input.targetPreset}
              custom={input.targetCustom}
              error={errors.targetWattage}
              onPreset={(targetPreset) => set({ targetPreset })}
              onCustom={(targetCustom) => set({ targetCustom })}
            />
          ) : (
            <p className="text-xs text-muted-foreground">
              Target wattage will be calculated from the desired cooking time.
            </p>
          )}

          {needsDesiredTime ? (
            <>
              <p className="text-xs font-medium text-accent">
                {input.mode === 'required-wattage'
                  ? 'Desired cooking time'
                  : 'Target microwave cooking time'}
              </p>
              {input.timeEntry === 'min-sec' || input.timeEntry === 'mmss' ? (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass} htmlFor="mw-dmin">
                      Minutes
                    </label>
                    <FieldShell error={errors.desiredMinutes}>
                      <input
                        id="mw-dmin"
                        className={inputClass}
                        inputMode="numeric"
                        value={input.desiredMinutes}
                        onChange={(e) =>
                          set({ desiredMinutes: e.target.value })
                        }
                      />
                    </FieldShell>
                    {errors.desiredMinutes ? (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.desiredMinutes}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="mw-dsec">
                      Seconds
                    </label>
                    <FieldShell error={errors.desiredSeconds}>
                      <input
                        id="mw-dsec"
                        className={inputClass}
                        inputMode="numeric"
                        value={input.desiredSeconds}
                        onChange={(e) =>
                          set({ desiredSeconds: e.target.value })
                        }
                      />
                    </FieldShell>
                    {errors.desiredSeconds ? (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.desiredSeconds}
                      </p>
                    ) : null}
                  </div>
                </div>
              ) : (
                <div>
                  <label className={labelClass} htmlFor="mw-dtotal">
                    Desired time (seconds)
                  </label>
                  <FieldShell error={errors.desiredTotalSeconds}>
                    <input
                      id="mw-dtotal"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.desiredTotalSeconds}
                      onChange={(e) =>
                        set({ desiredTotalSeconds: e.target.value })
                      }
                    />
                    <span className="pr-3 text-xs text-muted-foreground">s</span>
                  </FieldShell>
                  {errors.desiredTotalSeconds ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.desiredTotalSeconds}
                    </p>
                  ) : null}
                </div>
              )}
            </>
          ) : null}
        </div>
      </section>
    </div>
  );
}
