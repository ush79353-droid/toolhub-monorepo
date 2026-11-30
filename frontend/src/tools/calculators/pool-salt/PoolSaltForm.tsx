'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  BAG_PRESET_LABELS,
  CONC_UNIT_LABELS,
  TARGET_PRESETS,
  VOLUME_UNIT_LABELS,
  type BagPreset,
  type ConcentrationUnit,
  type LengthUnit,
  type PoolSaltFieldErrors,
  type PoolSaltInput,
  type PoolSaltResult,
  type PoolShape,
  type VolumeUnit,
} from './types';
import {
  convertConcentrationToPpm,
  convertLitersToVolumeUnit,
  convertPpmToUnit,
  convertVolumeToLiters,
} from './calculation';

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

interface Props {
  input: PoolSaltInput;
  errors: PoolSaltFieldErrors;
  result: PoolSaltResult | null;
  onChange: (next: PoolSaltInput) => void;
}

export function PoolSaltForm({
  input,
  errors,
  result: _result,
  onChange,
}: Props) {
  void _result;
  const set = (patch: Partial<PoolSaltInput>) =>
    onChange({ ...input, ...patch });

  const switchVolumeUnit = (volumeUnit: VolumeUnit) => {
    const liters = convertVolumeToLiters(Number(input.volume), input.volumeUnit);
    if (!Number.isFinite(liters) || input.volume.trim() === '') {
      set({ volumeUnit });
      return;
    }
    const next = convertLitersToVolumeUnit(liters, volumeUnit);
    set({ volumeUnit, volume: String(roundDisplay(next)) });
  };

  const switchConcUnit = (
    field: 'current' | 'target',
    unit: ConcentrationUnit
  ) => {
    if (field === 'current') {
      const ppm = convertConcentrationToPpm(
        Number(input.currentConc),
        input.currentUnit
      );
      if (!Number.isFinite(ppm) || input.currentConc.trim() === '') {
        set({ currentUnit: unit });
        return;
      }
      set({
        currentUnit: unit,
        currentConc: String(roundDisplay(convertPpmToUnit(ppm, unit))),
      });
      return;
    }
    const ppm = convertConcentrationToPpm(
      Number(input.targetConc),
      input.targetUnit
    );
    if (!Number.isFinite(ppm) || input.targetConc.trim() === '') {
      set({ targetUnit: unit });
      return;
    }
    set({
      targetUnit: unit,
      targetConc: String(roundDisplay(convertPpmToUnit(ppm, unit))),
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Pool volume</h3>
        <div className="mt-3 space-y-3">
          {!input.showVolumeHelper ? (
            <div>
              <label className={labelClass} htmlFor="ps-volume">
                Pool volume
              </label>
              <div className="flex gap-2">
                <FieldShell error={errors.volume}>
                  <input
                    id="ps-volume"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.volume}
                    onChange={(e) => set({ volume: e.target.value })}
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
                  {(Object.keys(VOLUME_UNIT_LABELS) as VolumeUnit[]).map(
                    (u) => (
                      <option key={u} value={u}>
                        {VOLUME_UNIT_LABELS[u]}
                      </option>
                    )
                  )}
                </select>
              </div>
              {errors.volume ? (
                <p className="mt-1 text-xs text-rose-600">{errors.volume}</p>
              ) : null}
            </div>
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
              <div>
                <label className={labelClass} htmlFor="ps-shape">
                  Pool shape
                </label>
                <select
                  id="ps-shape"
                  className={selectClass}
                  value={input.poolShape}
                  onChange={(e) =>
                    set({ poolShape: e.target.value as PoolShape })
                  }
                >
                  <option value="rectangular">Rectangular</option>
                  <option value="circular">Circular</option>
                  <option value="oval">Oval</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="ps-lu">
                  Dimension unit
                </label>
                <select
                  id="ps-lu"
                  className={selectClass}
                  value={input.lengthUnit}
                  onChange={(e) =>
                    set({ lengthUnit: e.target.value as LengthUnit })
                  }
                >
                  <option value="m">Meters</option>
                  <option value="ft">Feet</option>
                </select>
              </div>
              {input.poolShape !== 'circular' ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="ps-len">
                      Length
                    </label>
                    <FieldShell error={errors.length}>
                      <input
                        id="ps-len"
                        className={inputClass}
                        inputMode="decimal"
                        value={input.length}
                        onChange={(e) => set({ length: e.target.value })}
                      />
                    </FieldShell>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="ps-wid">
                      Width
                    </label>
                    <FieldShell error={errors.width}>
                      <input
                        id="ps-wid"
                        className={inputClass}
                        inputMode="decimal"
                        value={input.width}
                        onChange={(e) => set({ width: e.target.value })}
                      />
                    </FieldShell>
                  </div>
                </div>
              ) : (
                <div>
                  <label className={labelClass} htmlFor="ps-diam">
                    Diameter
                  </label>
                  <FieldShell error={errors.diameter}>
                    <input
                      id="ps-diam"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.diameter}
                      onChange={(e) => set({ diameter: e.target.value })}
                    />
                  </FieldShell>
                </div>
              )}
              <div>
                <label className={labelClass} htmlFor="ps-depth">
                  Average depth
                  <InfoTooltip content="Average depth ≈ (shallow end + deep end) / 2 for typical residential pools." />
                </label>
                <FieldShell error={errors.depth}>
                  <input
                    id="ps-depth"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.depth}
                    onChange={(e) => set({ depth: e.target.value })}
                  />
                </FieldShell>
              </div>
              <p className="text-xs text-muted-foreground">
                Geometric estimates may be approximate for irregular shapes.
              </p>
            </div>
          ) : null}
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Current salt concentration
        </h3>
        <div className="mt-3 flex gap-2">
          <FieldShell error={errors.currentConc}>
            <input
              id="ps-cur"
              className={inputClass}
              inputMode="decimal"
              value={input.currentConc}
              onChange={(e) => set({ currentConc: e.target.value })}
              aria-label="Current salt concentration"
            />
          </FieldShell>
          <select
            aria-label="Current concentration unit"
            className={`${selectClass} w-28 shrink-0`}
            value={input.currentUnit}
            onChange={(e) =>
              switchConcUnit('current', e.target.value as ConcentrationUnit)
            }
          >
            {(Object.keys(CONC_UNIT_LABELS) as ConcentrationUnit[]).map(
              (u) => (
                <option key={u} value={u}>
                  {CONC_UNIT_LABELS[u]}
                </option>
              )
            )}
          </select>
        </div>
        {errors.currentConc ? (
          <p className="mt-1 text-xs text-rose-600">{errors.currentConc}</p>
        ) : null}
        <p className="mt-2 text-xs text-muted-foreground">
          Dilute-water approximation: ppm ≈ mg/L. Dense brine needs density for
          exact mass-fraction conversion.
        </p>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Desired salt concentration
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {TARGET_PRESETS.map((ppm) => (
            <button
              key={ppm}
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-semibold text-accent hover:bg-muted/30"
              onClick={() =>
                set({
                  targetConc: String(
                    roundDisplay(convertPpmToUnit(ppm, input.targetUnit))
                  ),
                })
              }
            >
              {ppm} ppm
            </button>
          ))}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Example targets only—manufacturer ranges take precedence.
        </p>
        <div className="mt-3 flex gap-2">
          <FieldShell error={errors.targetConc}>
            <input
              id="ps-tgt"
              className={inputClass}
              inputMode="decimal"
              value={input.targetConc}
              onChange={(e) => set({ targetConc: e.target.value })}
              aria-label="Desired salt concentration"
            />
          </FieldShell>
          <select
            aria-label="Target concentration unit"
            className={`${selectClass} w-28 shrink-0`}
            value={input.targetUnit}
            onChange={(e) =>
              switchConcUnit('target', e.target.value as ConcentrationUnit)
            }
          >
            {(Object.keys(CONC_UNIT_LABELS) as ConcentrationUnit[]).map(
              (u) => (
                <option key={u} value={u}>
                  {CONC_UNIT_LABELS[u]}
                </option>
              )
            )}
          </select>
        </div>
        {errors.targetConc ? (
          <p className="mt-1 text-xs text-rose-600">{errors.targetConc}</p>
        ) : null}
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Salt bags</h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="ps-bag">
              Bag size
            </label>
            <select
              id="ps-bag"
              className={selectClass}
              value={input.bagPreset}
              onChange={(e) =>
                set({ bagPreset: e.target.value as BagPreset })
              }
            >
              {(Object.keys(BAG_PRESET_LABELS) as BagPreset[]).map((k) => (
                <option key={k} value={k}>
                  {BAG_PRESET_LABELS[k]}
                </option>
              ))}
            </select>
          </div>
          {input.bagPreset === 'custom' ? (
            <div>
              <label className={labelClass} htmlFor="ps-cbag">
                Custom bag weight
              </label>
              <FieldShell error={errors.customBagKg}>
                <input
                  id="ps-cbag"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.customBagKg}
                  onChange={(e) => set({ customBagKg: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">kg</span>
              </FieldShell>
            </div>
          ) : null}
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Advanced options
        </h3>
        <div className="mt-3 space-y-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showPurity}
              onChange={(e) => set({ showPurity: e.target.checked })}
            />
            Salt purity adjustment
          </label>
          {input.showPurity ? (
            <FieldShell error={errors.purityPercent}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.purityPercent}
                onChange={(e) => set({ purityPercent: e.target.value })}
                aria-label="Purity percent"
              />
              <span className="pr-3 text-xs text-muted-foreground">%</span>
            </FieldShell>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showInventory}
              onChange={(e) => set({ showInventory: e.target.checked })}
            />
            Unopened bags already purchased
          </label>
          {input.showInventory ? (
            <FieldShell error={errors.inventoryBags}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.inventoryBags}
                onChange={(e) => set({ inventoryBags: e.target.value })}
                aria-label="Inventory bags"
              />
            </FieldShell>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showCost}
              onChange={(e) => set({ showCost: e.target.checked })}
            />
            Optional salt cost
          </label>
          {input.showCost ? (
            <div className="space-y-2">
              <CurrencySelect
                id="ps-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) => set({ currency })}
              />
              <p className="text-xs text-muted-foreground">
                {CURRENCY_DENOMINATION_NOTE}
              </p>
              <FieldShell error={errors.pricePerBag}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.pricePerBag}
                  onChange={(e) => set({ pricePerBag: e.target.value })}
                  aria-label="Price per bag"
                />
              </FieldShell>
            </div>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showDilution}
              onChange={(e) => set({ showDilution: e.target.checked })}
            />
            High-salt dilution estimator
          </label>
          {input.showDilution ? (
            <div>
              <label className={labelClass} htmlFor="ps-rw">
                Replacement water salinity (ppm)
              </label>
              <FieldShell error={errors.replacementWaterPpm}>
                <input
                  id="ps-rw"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.replacementWaterPpm}
                  onChange={(e) =>
                    set({ replacementWaterPpm: e.target.value })
                  }
                />
              </FieldShell>
            </div>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showMassBalance}
              onChange={(e) => set({ showMassBalance: e.target.checked })}
            />
            Project ppm after adding a chosen salt mass
          </label>
          {input.showMassBalance ? (
            <FieldShell error={errors.addSaltKg}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.addSaltKg}
                onChange={(e) => set({ addSaltKg: e.target.value })}
                aria-label="Salt kg to add"
                placeholder="kg to add"
              />
            </FieldShell>
          ) : null}
        </div>
      </section>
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
