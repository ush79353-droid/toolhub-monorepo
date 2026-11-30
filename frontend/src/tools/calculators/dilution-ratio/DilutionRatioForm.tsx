'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertVolume } from './calculation';
import {
  CONVENTION_LABELS,
  MODE_LABELS,
  RATIO_PRESETS,
  VOLUME_UNITS,
  VOLUME_UNIT_LABELS,
  type CalcMode,
  type DilutionRatioFieldErrors,
  type DilutionRatioInput,
  type DilutionRatioResult,
  type RatioConvention,
  type VolumeUnit,
} from './types';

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

interface DilutionRatioFormProps {
  input: DilutionRatioInput;
  errors: DilutionRatioFieldErrors;
  result: DilutionRatioResult | null;
  onChange: (next: DilutionRatioInput) => void;
}

function convertField(
  raw: string,
  from: VolumeUnit,
  to: VolumeUnit,
): string {
  if (!raw.trim()) return raw;
  const n = Number(raw.replace(/,/g, ''));
  if (!Number.isFinite(n)) return raw;
  return String(Number(convertVolume(n, from, to).toPrecision(10)));
}

export function DilutionRatioForm({
  input,
  errors,
  result: _result,
  onChange,
}: DilutionRatioFormProps) {
  void _result;
  const set = (patch: Partial<DilutionRatioInput>) =>
    onChange({ ...input, ...patch });

  const switchUnit = (next: VolumeUnit) => {
    if (next === input.volumeUnit) return;
    set({
      volumeUnit: next,
      finalVolume: convertField(input.finalVolume, input.volumeUnit, next),
      concentrateVolume: convertField(
        input.concentrateVolume,
        input.volumeUnit,
        next,
      ),
      solventVolume: convertField(input.solventVolume, input.volumeUnit, next),
    });
  };

  const switchChartUnit = (next: VolumeUnit) => {
    if (next === input.chartUnit) return;
    set({
      chartUnit: next,
      chartFinalVolume: convertField(
        input.chartFinalVolume,
        input.chartUnit,
        next,
      ),
    });
  };

  const applyPreset = (preset: string) => {
    if (preset === 'custom') {
      set({ ratioPreset: 'custom' });
      return;
    }
    const [a, b] = preset.split(':');
    set({
      ratioPreset: preset,
      concentrateParts: a,
      otherParts: b,
    });
  };

  const showRatio =
    input.mode !== 'from-volumes' && input.mode !== 'dilution-factor';
  const showFinal =
    input.mode === 'from-final' || input.mode === 'dilution-factor';
  const showConcentrate =
    input.mode === 'from-concentrate' ||
    input.mode === 'from-volumes' ||
    input.mode === 'dilution-factor';
  const showSolvent =
    input.mode === 'from-solvent' || input.mode === 'from-volumes';

  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="dr-convention">
          Ratio convention
          <InfoTooltip content="Concentrate : solvent counts concentrate and diluent parts. Concentrate : final counts concentrate against total solution parts. A 1:4 concentrate-to-solvent mix equals 1:5 concentrate-to-final." />
        </label>
        <select
          id="dr-convention"
          className={selectClass}
          value={input.convention}
          onChange={(e) =>
            set({ convention: e.target.value as RatioConvention })
          }
        >
          {(Object.keys(CONVENTION_LABELS) as RatioConvention[]).map((c) => (
            <option key={c} value={c}>
              {CONVENTION_LABELS[c]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="dr-mode">
          Calculation mode
        </label>
        <select
          id="dr-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => set({ mode: e.target.value as CalcMode })}
        >
          {(Object.keys(MODE_LABELS) as CalcMode[]).map((m) => (
            <option key={m} value={m}>
              {MODE_LABELS[m]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="dr-unit">
          Volume unit
        </label>
        <select
          id="dr-unit"
          className={selectClass}
          value={input.volumeUnit}
          onChange={(e) => switchUnit(e.target.value as VolumeUnit)}
        >
          {VOLUME_UNITS.map((u) => (
            <option key={u} value={u}>
              {VOLUME_UNIT_LABELS[u]}
            </option>
          ))}
        </select>
      </div>

      {showRatio ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <div>
            <label className={labelClass} htmlFor="dr-preset">
              Dilution ratio preset
            </label>
            <select
              id="dr-preset"
              className={selectClass}
              value={input.ratioPreset}
              onChange={(e) => applyPreset(e.target.value)}
            >
              {RATIO_PRESETS.map((p) => (
                <option key={p} value={p}>
                  {p === 'custom' ? 'Custom' : p}
                </option>
              ))}
            </select>
          </div>
          {input.ratioPreset === 'custom' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="dr-a">
                  Concentrate parts
                </label>
                <FieldShell error={errors.concentrateParts}>
                  <input
                    id="dr-a"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.concentrateParts}
                    onChange={(e) =>
                      set({
                        concentrateParts: e.target.value,
                        ratioPreset: 'custom',
                      })
                    }
                  />
                </FieldShell>
                {errors.concentrateParts ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.concentrateParts}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="dr-b">
                  {input.convention === 'concentrate-to-solvent'
                    ? 'Solvent parts'
                    : 'Final-solution parts'}
                </label>
                <FieldShell error={errors.otherParts}>
                  <input
                    id="dr-b"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.otherParts}
                    onChange={(e) =>
                      set({
                        otherParts: e.target.value,
                        ratioPreset: 'custom',
                      })
                    }
                  />
                </FieldShell>
                {errors.otherParts ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.otherParts}</p>
                ) : null}
              </div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              Using {input.ratioPreset} as{' '}
              {CONVENTION_LABELS[input.convention].toLowerCase()}.
            </p>
          )}
        </div>
      ) : null}

      {showFinal ? (
        <div>
          <label className={labelClass} htmlFor="dr-final">
            Final solution volume
          </label>
          <FieldShell error={errors.finalVolume}>
            <input
              id="dr-final"
              className={inputClass}
              inputMode="decimal"
              value={input.finalVolume}
              onChange={(e) => set({ finalVolume: e.target.value })}
            />
          </FieldShell>
          {errors.finalVolume ? (
            <p className="mt-1 text-xs text-rose-600">{errors.finalVolume}</p>
          ) : null}
        </div>
      ) : null}

      {showConcentrate ? (
        <div>
          <label className={labelClass} htmlFor="dr-conc">
            Concentrate volume
          </label>
          <FieldShell error={errors.concentrateVolume}>
            <input
              id="dr-conc"
              className={inputClass}
              inputMode="decimal"
              value={input.concentrateVolume}
              onChange={(e) => set({ concentrateVolume: e.target.value })}
            />
          </FieldShell>
          {errors.concentrateVolume ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.concentrateVolume}
            </p>
          ) : null}
        </div>
      ) : null}

      {showSolvent ? (
        <div>
          <label className={labelClass} htmlFor="dr-solv">
            Solvent / water volume
          </label>
          <FieldShell error={errors.solventVolume}>
            <input
              id="dr-solv"
              className={inputClass}
              inputMode="decimal"
              value={input.solventVolume}
              onChange={(e) => set({ solventVolume: e.target.value })}
            />
          </FieldShell>
          {errors.solventVolume ? (
            <p className="mt-1 text-xs text-rose-600">{errors.solventVolume}</p>
          ) : null}
        </div>
      ) : null}

      <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
        <p className="text-sm font-semibold text-accent">
          Dilution reference chart volume
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="dr-chart-v">
              Chart final volume
            </label>
            <FieldShell error={errors.chartFinalVolume}>
              <input
                id="dr-chart-v"
                className={inputClass}
                inputMode="decimal"
                value={input.chartFinalVolume}
                onChange={(e) => set({ chartFinalVolume: e.target.value })}
              />
            </FieldShell>
            {errors.chartFinalVolume ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.chartFinalVolume}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="dr-chart-u">
              Chart unit
            </label>
            <select
              id="dr-chart-u"
              className={selectClass}
              value={input.chartUnit}
              onChange={(e) => switchChartUnit(e.target.value as VolumeUnit)}
            >
              {VOLUME_UNITS.map((u) => (
                <option key={u} value={u}>
                  {VOLUME_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
