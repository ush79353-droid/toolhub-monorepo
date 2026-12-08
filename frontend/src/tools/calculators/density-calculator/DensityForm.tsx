'use client';

import Link from 'next/link';
import {
  formatDensityValue,
  rescaleDensity,
  rescaleMass,
  rescaleVolume,
} from './calculation';
import {
  DENSITY_UNIT_LABEL,
  DENSITY_UNIT_SHORT,
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  MASS_MODE_DENSITY_UNITS,
  MASS_MODE_VOLUME_UNITS,
  MASS_UNIT_LABEL,
  MASS_UNIT_SHORT,
  MODE_FORMULA,
  MODE_LABEL,
  VOLUME_MODE_MASS_UNITS,
  VOLUME_UNIT_LABEL,
  VOLUME_UNIT_SHORT,
  type DensityFieldErrors,
  type DensityInput,
  type DensityMode,
  type DensityResult,
  type DensityUnit,
  type MassUnit,
  type VolumeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const bannerClass =
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-accent';
const btnPrimary =
  'inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:opacity-95';
const btnSecondary =
  'inline-flex h-11 items-center justify-center rounded-lg border border-border bg-white px-4 text-sm font-medium text-accent hover:bg-muted/40';
const selectClass =
  'h-11 max-w-[13rem] shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none';

interface Props {
  input: DensityInput;
  errors: DensityFieldErrors;
  result: DensityResult | null;
  onChange: (next: DensityInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

export function DensityForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<DensityInput>) =>
    onChange({ ...input, ...patch });

  const setMode = (mode: DensityMode) => {
    if (mode === input.mode) return;
    let next: DensityInput = { ...input, mode };
    if (mode === 'mass' && !MASS_MODE_DENSITY_UNITS.includes(input.densityUnit)) {
      next = { ...next, densityUnit: 'kg_m3' };
    }
    if (mode === 'mass' && !MASS_MODE_VOLUME_UNITS.includes(input.volumeUnit)) {
      next = { ...next, volumeUnit: 'm3' };
    }
    if (mode === 'volume' && !VOLUME_MODE_MASS_UNITS.includes(input.massUnit)) {
      next = { ...next, massUnit: 'kg' };
    }
    onChange(next);
  };

  const changeMassUnit = (next: MassUnit) => {
    if (next === input.massUnit) return;
    const raw = input.mass.trim();
    if (!raw || !Number.isFinite(Number(raw))) {
      set({ massUnit: next });
      return;
    }
    set({
      massUnit: next,
      mass: String(
        Number(rescaleMass(Number(raw), input.massUnit, next).toPrecision(8)),
      ),
    });
  };

  const changeVolumeUnit = (next: VolumeUnit) => {
    if (next === input.volumeUnit) return;
    const raw = input.volume.trim();
    if (!raw || !Number.isFinite(Number(raw))) {
      set({ volumeUnit: next });
      return;
    }
    set({
      volumeUnit: next,
      volume: String(
        Number(
          rescaleVolume(Number(raw), input.volumeUnit, next).toPrecision(8),
        ),
      ),
    });
  };

  const changeDensityUnit = (next: DensityUnit) => {
    if (next === input.densityUnit) return;
    const raw = input.density.trim();
    if (!raw || !Number.isFinite(Number(raw))) {
      set({ densityUnit: next });
      return;
    }
    set({
      densityUnit: next,
      density: String(
        Number(
          rescaleDensity(Number(raw), input.densityUnit, next).toPrecision(8),
        ),
      ),
    });
  };

  const densityOptions: readonly DensityUnit[] =
    input.mode === 'mass'
      ? MASS_MODE_DENSITY_UNITS
      : (Object.keys(DENSITY_UNIT_LABEL) as DensityUnit[]);

  const volumeOptions: readonly VolumeUnit[] =
    input.mode === 'mass'
      ? MASS_MODE_VOLUME_UNITS
      : (Object.keys(VOLUME_UNIT_LABEL) as VolumeUnit[]);

  const massOptions: readonly MassUnit[] =
    input.mode === 'volume'
      ? VOLUME_MODE_MASS_UNITS
      : (Object.keys(MASS_UNIT_LABEL) as MassUnit[]);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 font-mono text-xs text-accent sm:px-4 sm:text-sm">
        ρ = m / V
        <br />
        <span className="font-sans text-muted-foreground">
          Density = Mass ÷ Volume
        </span>
      </div>
      <div className={bannerClass} role="note">
        Modify the values and click the Calculate button to use.
      </div>

      <div
        className="flex flex-wrap gap-1 rounded-xl border border-border bg-muted/20 p-1"
        role="tablist"
        aria-label="Calculation mode"
      >
        {(Object.keys(MODE_LABEL) as DensityMode[]).map((mode) => {
          const active = input.mode === mode;
          return (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={active}
              className={`min-h-10 flex-1 rounded-lg px-3 text-xs font-medium sm:text-sm ${
                active
                  ? 'bg-accent text-white shadow-sm'
                  : 'text-accent hover:bg-white'
              }`}
              onClick={() => setMode(mode)}
            >
              {MODE_LABEL[mode]}
            </button>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground">
        Formula: <span className="font-mono text-accent">{MODE_FORMULA[input.mode]}</span>
      </p>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <div className={sectionClass}>
          <div className="space-y-3">
            {input.mode === 'density' || input.mode === 'volume' ? (
              <div>
                <label className={labelClass} htmlFor="den-mass">
                  Mass (m)
                </label>
                <div className={shellClass}>
                  <input
                    id="den-mass"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.mass}
                    onChange={(e) => set({ mass: e.target.value })}
                    autoComplete="off"
                  />
                  <select
                    className={selectClass}
                    aria-label="Mass unit"
                    value={input.massUnit}
                    onChange={(e) =>
                      changeMassUnit(e.target.value as MassUnit)
                    }
                  >
                    {massOptions.map((u) => (
                      <option key={u} value={u}>
                        {MASS_UNIT_LABEL[u]}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.mass ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.mass}
                  </p>
                ) : null}
              </div>
            ) : null}

            {input.mode === 'volume' || input.mode === 'mass' ? (
              <div>
                <label className={labelClass} htmlFor="den-density">
                  Density (ρ)
                </label>
                <div className={shellClass}>
                  <input
                    id="den-density"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.density}
                    onChange={(e) => set({ density: e.target.value })}
                    autoComplete="off"
                  />
                  <select
                    className={selectClass}
                    aria-label="Density unit"
                    value={input.densityUnit}
                    onChange={(e) =>
                      changeDensityUnit(e.target.value as DensityUnit)
                    }
                  >
                    {densityOptions.map((u) => (
                      <option key={u} value={u}>
                        {DENSITY_UNIT_LABEL[u]}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.density ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.density}
                  </p>
                ) : null}
              </div>
            ) : null}

            {input.mode === 'density' || input.mode === 'mass' ? (
              <div>
                <label className={labelClass} htmlFor="den-volume">
                  Volume (V)
                </label>
                <div className={shellClass}>
                  <input
                    id="den-volume"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.volume}
                    onChange={(e) => set({ volume: e.target.value })}
                    autoComplete="off"
                  />
                  <select
                    className={selectClass}
                    aria-label="Volume unit"
                    value={input.volumeUnit}
                    onChange={(e) =>
                      changeVolumeUnit(e.target.value as VolumeUnit)
                    }
                  >
                    {volumeOptions.map((u) => (
                      <option key={u} value={u}>
                        {VOLUME_UNIT_LABEL[u]}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.volume ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.volume}
                  </p>
                ) : null}
              </div>
            ) : null}

            {errors.form ? (
              <p className="text-xs text-destructive" role="alert">
                {errors.form}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2 pt-1">
              <button type="button" className={btnPrimary} onClick={onCalculate}>
                Calculate
              </button>
              <button type="button" className={btnSecondary} onClick={onClear}>
                Clear
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className={sectionClass}>
            <p className="text-[13px] font-medium text-accent">Related</p>
            <Link
              href="/tools/mass-calculator"
              className="mt-2 inline-flex text-sm font-medium text-accent underline-offset-2 hover:underline"
            >
              Mass Calculator
            </Link>
          </div>

          {result ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-3 sm:px-4">
              <p className="text-[13px] font-semibold text-accent">
                {result.primaryLabel}
              </p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
                {formatDensityValue(result.displayValue)} {result.displayUnit}
              </p>

              {input.mode === 'density' ? (
                <label className="mt-3 block text-xs font-medium text-accent">
                  Output density unit
                  <select
                    className="mt-1 h-10 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
                    value={input.resultDensityUnit}
                    onChange={(e) =>
                      set({
                        resultDensityUnit: e.target.value as DensityUnit,
                      })
                    }
                  >
                    {(Object.keys(DENSITY_UNIT_LABEL) as DensityUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {DENSITY_UNIT_LABEL[u]}
                        </option>
                      ),
                    )}
                  </select>
                </label>
              ) : null}

              {input.mode === 'volume' ? (
                <label className="mt-3 block text-xs font-medium text-accent">
                  Output volume unit
                  <select
                    className="mt-1 h-10 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
                    value={input.resultVolumeUnit}
                    onChange={(e) =>
                      set({
                        resultVolumeUnit: e.target.value as VolumeUnit,
                      })
                    }
                  >
                    {(Object.keys(VOLUME_UNIT_LABEL) as VolumeUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {VOLUME_UNIT_LABEL[u]}
                        </option>
                      ),
                    )}
                  </select>
                </label>
              ) : null}

              {input.mode === 'mass' ? (
                <label className="mt-3 block text-xs font-medium text-accent">
                  Output mass unit
                  <select
                    className="mt-1 h-10 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
                    value={input.resultMassUnit}
                    onChange={(e) =>
                      set({ resultMassUnit: e.target.value as MassUnit })
                    }
                  >
                    {(Object.keys(MASS_UNIT_LABEL) as MassUnit[]).map((u) => (
                      <option key={u} value={u}>
                        {MASS_UNIT_LABEL[u]}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}

              <p className="mt-2 text-xs text-muted-foreground">
                Mode: {MODE_LABEL[result.mode]} · Formula: {result.formulaUsed}
              </p>
              {result.inputs.mass != null && result.inputs.massUnit ? (
                <p className="mt-1 text-xs text-muted-foreground">
                  Mass: {formatDensityValue(result.inputs.mass)}{' '}
                  {MASS_UNIT_SHORT[result.inputs.massUnit]}
                </p>
              ) : null}
              {result.inputs.volume != null && result.inputs.volumeUnit ? (
                <p className="mt-1 text-xs text-muted-foreground">
                  Volume: {formatDensityValue(result.inputs.volume)}{' '}
                  {VOLUME_UNIT_SHORT[result.inputs.volumeUnit]}
                </p>
              ) : null}
              {result.inputs.density != null && result.inputs.densityUnit ? (
                <p className="mt-1 text-xs text-muted-foreground">
                  Density: {formatDensityValue(result.inputs.density)}{' '}
                  {DENSITY_UNIT_SHORT[result.inputs.densityUnit]}
                </p>
              ) : null}

              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-white px-3 py-2 font-mono text-[11px] text-accent">
                {result.breakdown}
              </pre>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              {EMPTY_RESULT_MESSAGE}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
