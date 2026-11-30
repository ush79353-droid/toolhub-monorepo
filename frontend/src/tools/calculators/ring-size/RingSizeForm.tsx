'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  convertLength,
  formatMeasurement,
  listSizesForSystem,
} from './calculation';
import { RING_SIZE_CHART, entryCircumferenceMm } from './chart-data';
import { RingDiagram } from './RingDiagram';
import {
  MODE_LABELS,
  SYSTEM_LABELS,
  UNIT_LABELS,
  type RingInputMode,
  type RingMeasurementUnit,
  type RingSizeFieldErrors,
  type RingSizeInput,
  type RingSizeResult,
  type RingSizeSystem,
} from './types';
import { syncedCompanionValue } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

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

interface RingSizeFormProps {
  input: RingSizeInput;
  errors: RingSizeFieldErrors;
  result: RingSizeResult | null;
  onChange: (next: RingSizeInput) => void;
}

export function RingSizeForm({
  input,
  errors,
  result,
  onChange,
}: RingSizeFormProps) {
  const set = (patch: Partial<RingSizeInput>) =>
    onChange({ ...input, ...patch });
  const u = input.measurementUnit;
  const dash = '—';
  const sizeOptions = listSizesForSystem(input.selectedSystem);

  const switchUnit = (next: RingMeasurementUnit) => {
    if (next === input.measurementUnit) return;
    const patch: Partial<RingSizeInput> = { measurementUnit: next };
    for (const key of ['diameter', 'circumference'] as const) {
      const raw = input[key].trim();
      if (!raw) continue;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) continue;
      patch[key] = String(
        Number(convertLength(n, input.measurementUnit, next).toFixed(4)),
      );
    }
    set(patch);
  };

  const setMode = (mode: RingInputMode) => {
    if (mode === input.mode) return;
    if (mode === 'known-size') {
      set({
        mode,
        selectedRingSize:
          input.selectedRingSize || sizeOptions[0] || '7',
      });
      return;
    }
    set({ mode });
  };

  const onDiameterChange = (value: string) => {
    set({
      mode: 'diameter',
      diameter: value,
      circumference: syncedCompanionValue('diameter', value, u),
    });
  };

  const onCircumferenceChange = (value: string) => {
    set({
      mode: 'circumference',
      circumference: value,
      diameter: syncedCompanionValue('circumference', value, u),
    });
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        C = πD. International labels follow the Omega ISO-style chart —
        jewelers may differ. Equivalents can be approximate.
      </p>

      <fieldset>
        <legend className={labelClass}>Input mode</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(MODE_LABELS) as RingInputMode[]).map((m) => (
            <label
              key={m}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.mode === m
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="ring-mode"
                checked={input.mode === m}
                onChange={() => setMode(m)}
                className="accent-primary"
              />
              {MODE_LABELS[m]}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="rs-unit" className={labelClass}>
          Measurement units
        </label>
        <select
          id="rs-unit"
          className={`${selectClass} max-w-[140px]`}
          value={input.measurementUnit}
          onChange={(e) =>
            switchUnit(e.target.value as RingMeasurementUnit)
          }
        >
          {(Object.keys(UNIT_LABELS) as RingMeasurementUnit[]).map((unit) => (
            <option key={unit} value={unit}>
              {UNIT_LABELS[unit]}
            </option>
          ))}
        </select>
      </div>

      <RingDiagram
        diameterLabel={
          result
            ? formatMeasurement(result.insideDiameterMm, u)
            : input.diameter
              ? `${input.diameter} ${u}`
              : dash
        }
        circumferenceLabel={
          result
            ? formatMeasurement(result.insideCircumferenceMm, u)
            : input.circumference
              ? `${input.circumference} ${u}`
              : dash
        }
      />

      {input.mode !== 'known-size' ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <p className="text-sm font-semibold text-accent">
            Measurements to ring size
          </p>
          <div>
            <label htmlFor="rs-dia" className={labelClass}>
              Inside diameter
              <InfoTooltip
                label="Diameter"
                text="Measure the inside diameter of a ring that fits, across the center."
              />
            </label>
            <FieldShell error={errors.diameter}>
              <input
                id="rs-dia"
                className={inputClass}
                inputMode="decimal"
                value={input.diameter}
                aria-invalid={Boolean(errors.diameter)}
                onChange={(e) => onDiameterChange(e.target.value)}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.diameter ? (
              <p className="mt-1 text-xs text-rose-600">{errors.diameter}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="rs-circ" className={labelClass}>
              Inside circumference
              <InfoTooltip
                label="Circumference"
                text="Finger or ring inside circumference. Syncs with diameter via C = πD."
              />
            </label>
            <FieldShell error={errors.circumference}>
              <input
                id="rs-circ"
                className={inputClass}
                inputMode="decimal"
                value={input.circumference}
                aria-invalid={Boolean(errors.circumference)}
                onChange={(e) => onCircumferenceChange(e.target.value)}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.circumference ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.circumference}
              </p>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <p className="text-sm font-semibold text-accent">Known ring size</p>
          <div>
            <label htmlFor="rs-sys" className={labelClass}>
              Sizing system
            </label>
            <select
              id="rs-sys"
              className={selectClass}
              value={input.selectedSystem}
              onChange={(e) => {
                const system = e.target.value as RingSizeSystem;
                const opts = listSizesForSystem(system);
                set({
                  selectedSystem: system,
                  selectedRingSize: opts[0] ?? '',
                });
              }}
            >
              {(Object.keys(SYSTEM_LABELS) as RingSizeSystem[]).map((s) => (
                <option key={s} value={s}>
                  {SYSTEM_LABELS[s]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="rs-size" className={labelClass}>
              Ring size
            </label>
            <select
              id="rs-size"
              className={selectClass}
              value={input.selectedRingSize}
              onChange={(e) => set({ selectedRingSize: e.target.value })}
            >
              {sizeOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {errors.selectedRingSize ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.selectedRingSize}
              </p>
            ) : null}
          </div>
        </div>
      )}

      <label className="inline-flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.showChart}
          onChange={(e) => set({ showChart: e.target.checked })}
        />
        Show international comparison chart
      </label>

      {input.showChart ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="min-w-[640px] w-full text-left text-xs">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-2 py-2 font-semibold">Ø mm</th>
                <th className="px-2 py-2 font-semibold">Circ mm</th>
                <th className="px-2 py-2 font-semibold">US/CA</th>
                <th className="px-2 py-2 font-semibold">UK/AU</th>
                <th className="px-2 py-2 font-semibold">EU</th>
                <th className="px-2 py-2 font-semibold">JP</th>
              </tr>
            </thead>
            <tbody>
              {RING_SIZE_CHART.map((row, i) => {
                const active = result?.chartIndex === i;
                return (
                  <tr
                    key={row.usCanada}
                    className={
                      active
                        ? 'bg-primary/10 text-accent'
                        : i % 2 === 0
                          ? 'bg-white'
                          : 'bg-muted/10'
                    }
                  >
                    <td className="px-2 py-1.5 tabular-nums">
                      {row.insideDiameterMm.toFixed(2)}
                    </td>
                    <td className="px-2 py-1.5 tabular-nums">
                      {entryCircumferenceMm(row).toFixed(2)}
                    </td>
                    <td className="px-2 py-1.5">{row.usCanada}</td>
                    <td className="px-2 py-1.5">{row.ukAustralia}</td>
                    <td className="px-2 py-1.5">{row.europeanISO}</td>
                    <td className="px-2 py-1.5">{row.japanese}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
