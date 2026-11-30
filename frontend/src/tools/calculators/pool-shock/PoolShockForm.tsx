'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  MODE_LABELS,
  SHOCK_TYPE_LABELS,
  VOLUME_UNIT_LABELS,
  type CalcMode,
  type LengthUnit,
  type LiquidStrengthMode,
  type PoolShape,
  type PoolShockFieldErrors,
  type PoolShockInput,
  type PoolShockResult,
  type ShockType,
  type VolumeUnit,
} from './types';
import { convertLitersToVolumeUnit, convertVolumeToLiters } from './calculation';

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

function roundDisplay(n: number): number {
  if (!Number.isFinite(n)) return n;
  const abs = Math.abs(n);
  if (abs >= 100) return Math.round(n * 100) / 100;
  if (abs >= 1) return Math.round(n * 1000) / 1000;
  return Math.round(n * 1e6) / 1e6;
}

interface Props {
  input: PoolShockInput;
  errors: PoolShockFieldErrors;
  result: PoolShockResult | null;
  onChange: (next: PoolShockInput) => void;
}

export function PoolShockForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PoolShockInput>) =>
    onChange({ ...input, ...patch });

  const switchVolumeUnit = (volumeUnit: VolumeUnit) => {
    const liters = convertVolumeToLiters(Number(input.volume), input.volumeUnit);
    if (!Number.isFinite(liters) || input.volume.trim() === '') {
      set({ volumeUnit });
      return;
    }
    set({
      volumeUnit,
      volume: String(roundDisplay(convertLitersToVolumeUnit(liters, volumeUnit))),
    });
  };

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-xs text-amber-950"
        role="note"
      >
        Concentrated pool chemicals are hazardous. Never mix chlorine products
        with each other, acids, or ammonia. Follow the product label, use
        protective equipment, and retest water before swimming. Calculator
        outputs are estimates only.
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {(Object.keys(MODE_LABELS) as CalcMode[]).map((mode) => (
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

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Pool / spa volume</h3>
        <div className="mt-3 space-y-3">
          {!input.showVolumeHelper ? (
            <div className="flex gap-2">
              <FieldShell error={errors.volume}>
                <input
                  id="psh-vol"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.volume}
                  onChange={(e) => set({ volume: e.target.value })}
                  aria-label="Pool volume"
                />
              </FieldShell>
              <select
                aria-label="Volume unit"
                className={`${selectClass} w-36 shrink-0`}
                value={input.volumeUnit}
                onChange={(e) =>
                  switchVolumeUnit(e.target.value as VolumeUnit)
                }
              >
                {(Object.keys(VOLUME_UNIT_LABELS) as VolumeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {VOLUME_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
          {errors.volume ? (
            <p className="text-xs text-rose-600">{errors.volume}</p>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showVolumeHelper}
              onChange={(e) => set({ showVolumeHelper: e.target.checked })}
            />
            Don&apos;t know your pool volume?
          </label>

          {input.showVolumeHelper ? (
            <div className="space-y-3">
              <select
                className={selectClass}
                value={input.poolShape}
                onChange={(e) =>
                  set({ poolShape: e.target.value as PoolShape })
                }
                aria-label="Pool shape"
              >
                <option value="rectangular">Rectangular</option>
                <option value="circular">Circular</option>
                <option value="oval">Oval</option>
              </select>
              <select
                className={selectClass}
                value={input.lengthUnit}
                onChange={(e) =>
                  set({ lengthUnit: e.target.value as LengthUnit })
                }
                aria-label="Dimension unit"
              >
                <option value="m">Meters</option>
                <option value="ft">Feet</option>
              </select>
              {input.poolShape !== 'circular' ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <FieldShell error={errors.length}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.length}
                      onChange={(e) => set({ length: e.target.value })}
                      aria-label="Length"
                      placeholder="Length"
                    />
                  </FieldShell>
                  <FieldShell error={errors.width}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.width}
                      onChange={(e) => set({ width: e.target.value })}
                      aria-label="Width"
                      placeholder="Width"
                    />
                  </FieldShell>
                </div>
              ) : (
                <FieldShell error={errors.diameter}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.diameter}
                    onChange={(e) => set({ diameter: e.target.value })}
                    aria-label="Diameter"
                    placeholder="Diameter"
                  />
                </FieldShell>
              )}
              <FieldShell error={errors.depth}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.depth}
                  onChange={(e) => set({ depth: e.target.value })}
                  aria-label="Average depth"
                  placeholder="Average depth"
                />
              </FieldShell>
            </div>
          ) : null}
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Choose your pool shock type
        </h3>
        <select
          className={`${selectClass} mt-3`}
          value={input.shockType}
          onChange={(e) => {
            const shockType = e.target.value as ShockType;
            set({
              shockType,
              packageUnit: shockType === 'cal-hypo' ? 'kg' : 'L',
            });
          }}
        >
          {(Object.keys(SHOCK_TYPE_LABELS) as ShockType[]).map((k) => (
            <option key={k} value={k}>
              {SHOCK_TYPE_LABELS[k]}
            </option>
          ))}
        </select>

        {input.shockType === 'cal-hypo' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="psh-pct">
              Available chlorine content
              <InfoTooltip content="Percent by mass from the product label—not every cal-hypo bag is the same strength." />
            </label>
            <FieldShell error={errors.granularPercent}>
              <input
                id="psh-pct"
                className={inputClass}
                inputMode="decimal"
                value={input.granularPercent}
                onChange={(e) => set({ granularPercent: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">%</span>
            </FieldShell>
            {errors.granularPercent ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.granularPercent}
              </p>
            ) : null}
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            <select
              className={selectClass}
              value={input.liquidStrengthMode}
              onChange={(e) =>
                set({
                  liquidStrengthMode: e.target.value as LiquidStrengthMode,
                })
              }
              aria-label="Liquid strength method"
            >
              <option value="gL">Available chlorine in g/L (label)</option>
              <option value="percent-density">
                % by mass + density (g/L)
              </option>
            </select>
            {input.liquidStrengthMode === 'gL' ? (
              <FieldShell error={errors.liquidAvailableGL}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.liquidAvailableGL}
                  onChange={(e) =>
                    set({ liquidAvailableGL: e.target.value })
                  }
                  aria-label="Available chlorine g/L"
                />
                <span className="pr-3 text-xs text-muted-foreground">g/L</span>
              </FieldShell>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <FieldShell error={errors.liquidPercent}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.liquidPercent}
                    onChange={(e) => set({ liquidPercent: e.target.value })}
                    aria-label="Percent by mass"
                  />
                  <span className="pr-3 text-xs text-muted-foreground">%</span>
                </FieldShell>
                <FieldShell error={errors.liquidDensityGL}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.liquidDensityGL}
                    onChange={(e) =>
                      set({ liquidDensityGL: e.target.value })
                    }
                    aria-label="Density g/L"
                  />
                  <span className="pr-3 text-xs text-muted-foreground">
                    g/L dens.
                  </span>
                </FieldShell>
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Do not treat liquid % the same as granular % without density.
            </p>
          </div>
        )}
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Chlorine measurements
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="psh-tac">
              Total available chlorine (TAC)
            </label>
            <FieldShell error={errors.tac}>
              <input
                id="psh-tac"
                className={inputClass}
                inputMode="decimal"
                value={input.tac}
                onChange={(e) => set({ tac: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">ppm</span>
            </FieldShell>
            {errors.tac ? (
              <p className="mt-1 text-xs text-rose-600">{errors.tac}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="psh-fac">
              Free available chlorine (FAC)
            </label>
            <FieldShell error={errors.fac}>
              <input
                id="psh-fac"
                className={inputClass}
                inputMode="decimal"
                value={input.fac}
                onChange={(e) => set({ fac: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">ppm</span>
            </FieldShell>
            {errors.fac ? (
              <p className="mt-1 text-xs text-rose-600">{errors.fac}</p>
            ) : null}
          </div>
        </div>
        {result ? (
          <p className="mt-2 text-xs text-accent">
            Combined available chlorine (CAC) ={' '}
            <span className="font-semibold tabular-nums">
              {result.breakdown.cacPpm} ppm
            </span>
          </p>
        ) : null}
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          {input.mode === 'breakpoint'
            ? 'Breakpoint estimate'
            : 'Desired free chlorine increase'}
        </h3>
        {input.mode === 'breakpoint' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="psh-k">
              Illustrative breakpoint factor
              <InfoTooltip content="Commonly cited ≈10× combined chlorine—an approximation, not a guaranteed dose." />
            </label>
            <FieldShell error={errors.breakpointFactor}>
              <input
                id="psh-k"
                className={inputClass}
                inputMode="decimal"
                value={input.breakpointFactor}
                onChange={(e) => set({ breakpointFactor: e.target.value })}
              />
            </FieldShell>
            <p className="mt-1 text-xs text-muted-foreground">
              Real demand depends on contaminants and water chemistry.
            </p>
          </div>
        ) : (
          <div className="mt-3">
            <label className={labelClass} htmlFor="psh-inc">
              Desired FC increase
            </label>
            <FieldShell error={errors.desiredIncreasePpm}>
              <input
                id="psh-inc"
                className={inputClass}
                inputMode="decimal"
                value={input.desiredIncreasePpm}
                onChange={(e) => set({ desiredIncreasePpm: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">ppm</span>
            </FieldShell>
            <p className="mt-1 text-xs text-muted-foreground">
              This is a concentration increase estimate, not a promised final FC.
            </p>
          </div>
        )}
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Optional advanced
        </h3>
        <div className="mt-3 space-y-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showCost}
              onChange={(e) => set({ showCost: e.target.checked })}
            />
            Product cost estimate
          </label>
          {input.showCost ? (
            <div className="space-y-2">
              <CurrencySelect
                id="psh-cur"
                value={input.currency}
                onChange={(currency: SupportedCurrency) => set({ currency })}
              />
              <p className="text-xs text-muted-foreground">
                {CURRENCY_DENOMINATION_NOTE}
              </p>
              <div className="flex gap-2">
                <FieldShell error={errors.packageSize}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.packageSize}
                    onChange={(e) => set({ packageSize: e.target.value })}
                    aria-label="Package size"
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-24 shrink-0`}
                  value={input.packageUnit}
                  onChange={(e) =>
                    set({
                      packageUnit: e.target.value as PoolShockInput['packageUnit'],
                    })
                  }
                >
                  {input.shockType === 'cal-hypo' ? (
                    <>
                      <option value="kg">kg</option>
                      <option value="g">g</option>
                    </>
                  ) : (
                    <>
                      <option value="L">L</option>
                      <option value="mL">mL</option>
                    </>
                  )}
                </select>
              </div>
              <FieldShell error={errors.pricePerPackage}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.pricePerPackage}
                  onChange={(e) => set({ pricePerPackage: e.target.value })}
                  aria-label="Price per package"
                />
              </FieldShell>
            </div>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showCyaInfo}
              onChange={(e) => set({ showCyaInfo: e.target.checked })}
            />
            Note cyanuric acid (informational)
          </label>
          {input.showCyaInfo ? (
            <>
              <FieldShell error={errors.cyaPpm}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.cyaPpm}
                  onChange={(e) => set({ cyaPpm: e.target.value })}
                  aria-label="CYA ppm"
                />
                <span className="pr-3 text-xs text-muted-foreground">ppm</span>
              </FieldShell>
              <p className="text-xs text-muted-foreground">
                CYA affects chlorine effectiveness; this tool does not invent an
                automatic dosage correction from CYA.
              </p>
            </>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showTempInfo}
              onChange={(e) => set({ showTempInfo: e.target.checked })}
            />
            Water temperature (informational)
          </label>
          {input.showTempInfo ? (
            <FieldShell error={errors.waterTempC}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.waterTempC}
                onChange={(e) => set({ waterTempC: e.target.value })}
                aria-label="Water temperature C"
              />
              <span className="pr-3 text-xs text-muted-foreground">°C</span>
            </FieldShell>
          ) : null}
        </div>
      </section>
    </div>
  );
}
