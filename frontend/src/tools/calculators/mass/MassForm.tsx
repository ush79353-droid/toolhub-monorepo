'use client';

import Link from 'next/link';
import {
  formatMassValue,
  rescaleDensity,
  rescaleVolume,
} from './calculation';
import {
  DENSITY_UNIT_LABEL,
  DENSITY_UNIT_SHORT,
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  MASS_UNIT_LABEL,
  MASS_UNIT_SHORT,
  VOLUME_UNIT_LABEL,
  VOLUME_UNIT_SHORT,
  type DensityUnit,
  type MassFieldErrors,
  type MassInput,
  type MassOutputUnit,
  type MassResult,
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
  input: MassInput;
  errors: MassFieldErrors;
  result: MassResult | null;
  onChange: (next: MassInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

export function MassForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<MassInput>) => onChange({ ...input, ...patch });

  const changeDensityUnit = (next: DensityUnit) => {
    if (next === input.densityUnit) return;
    const raw = input.density.trim();
    if (!raw) {
      set({ densityUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ densityUnit: next });
      return;
    }
    set({
      densityUnit: next,
      density: String(
        Number(rescaleDensity(n, input.densityUnit, next).toPrecision(8)),
      ),
    });
  };

  const changeVolumeUnit = (next: VolumeUnit) => {
    if (next === input.volumeUnit) return;
    const raw = input.volume.trim();
    if (!raw) {
      set({ volumeUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ volumeUnit: next });
      return;
    }
    set({
      volumeUnit: next,
      volume: String(
        Number(rescaleVolume(n, input.volumeUnit, next).toPrecision(8)),
      ),
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      <div className={bannerClass} role="note">
        Modify the values and click the Calculate button to use.
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="mass-density">
                Density
              </label>
              <div className={shellClass}>
                <input
                  id="mass-density"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.density}
                  onChange={(e) => set({ density: e.target.value })}
                  autoComplete="off"
                  placeholder="e.g. 8900"
                />
                <select
                  className={selectClass}
                  aria-label="Density unit"
                  value={input.densityUnit}
                  onChange={(e) =>
                    changeDensityUnit(e.target.value as DensityUnit)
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
              </div>
              {errors.density ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.density}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="mass-volume">
                Volume
              </label>
              <div className={shellClass}>
                <input
                  id="mass-volume"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.volume}
                  onChange={(e) => set({ volume: e.target.value })}
                  autoComplete="off"
                  placeholder="e.g. 1"
                />
                <select
                  className={selectClass}
                  aria-label="Volume unit"
                  value={input.volumeUnit}
                  onChange={(e) =>
                    changeVolumeUnit(e.target.value as VolumeUnit)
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
              </div>
              {errors.volume ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.volume}
                </p>
              ) : null}
            </div>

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
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 font-mono text-xs text-accent sm:px-4 sm:text-sm">
            Mass = Density × Volume
            <br />
            <span className="font-sans text-muted-foreground">m = ρ × V</span>
          </div>

          <div className={sectionClass}>
            <p className="text-[13px] font-medium text-accent">Related</p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <Link
                  href="/tools/density-calculator"
                  className="font-medium text-accent underline-offset-2 hover:underline"
                >
                  Density Calculator
                </Link>
                <span className="text-xs text-muted-foreground">
                  {' '}
                  (catalog)
                </span>
              </li>
              <li>
                <Link
                  href="/tools/density-conversion"
                  className="font-medium text-accent underline-offset-2 hover:underline"
                >
                  Density Conversion
                </Link>
              </li>
            </ul>
          </div>

          {result ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-3 sm:px-4">
              <p className="text-[13px] font-semibold text-accent">
                Calculated Mass
              </p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
                {formatMassValue(result.massDisplay)}{' '}
                {MASS_UNIT_SHORT[result.massUnit]}
              </p>

              <label className="mt-3 block text-xs font-medium text-accent">
                Output mass unit
                <select
                  className="mt-1 h-10 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
                  value={input.massUnit}
                  onChange={(e) =>
                    set({ massUnit: e.target.value as MassOutputUnit })
                  }
                  aria-label="Output mass unit"
                >
                  {(Object.keys(MASS_UNIT_LABEL) as MassOutputUnit[]).map(
                    (u) => (
                      <option key={u} value={u}>
                        {MASS_UNIT_LABEL[u]}
                      </option>
                    ),
                  )}
                </select>
              </label>

              <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">Density</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    {formatMassValue(result.densityInput)}{' '}
                    {DENSITY_UNIT_SHORT[result.densityUnit]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Volume</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    {formatMassValue(result.volumeInput)}{' '}
                    {VOLUME_UNIT_SHORT[result.volumeUnit]}
                  </dd>
                </div>
              </dl>

              <p className="mt-2 text-xs text-muted-foreground">
                Formula: {result.formulaUsed}
              </p>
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
