'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertLength } from './calculation';
import {
  ILLUSTRATIVE_WEIGHT_LB_PER_CORD,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  LOG_LENGTH_PRESETS,
  MOISTURE_LABELS,
  PRICING_UNIT_LABELS,
  WOOD_TYPE_LABELS,
  createStack,
  type CordOfWoodFieldErrors,
  type CordOfWoodInput,
  type CordOfWoodResult,
  type EnergyUnit,
  type LengthUnit,
  type MoistureCondition,
  type PricingUnit,
  type WoodStackDraft,
  type WoodType,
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

interface CordOfWoodFormProps {
  input: CordOfWoodInput;
  errors: CordOfWoodFieldErrors;
  result: CordOfWoodResult | null;
  onChange: (next: CordOfWoodInput) => void;
}

export function CordOfWoodForm({
  input,
  errors,
  result: _result,
  onChange,
}: CordOfWoodFormProps) {
  void _result;
  const set = (patch: Partial<CordOfWoodInput>) =>
    onChange({ ...input, ...patch });

  const updateStack = (id: string, patch: Partial<WoodStackDraft>) => {
    set({
      stacks: input.stacks.map((s) =>
        s.id === id ? { ...s, ...patch } : s,
      ),
    });
  };

  const switchStackUnit = (id: string, next: LengthUnit) => {
    const stack = input.stacks.find((s) => s.id === id);
    if (!stack || stack.unit === next) return;
    const conv = (raw: string) => {
      if (!raw.trim()) return raw;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) return raw;
      return String(Number(convertLength(n, stack.unit, next).toPrecision(8)));
    };
    updateStack(id, {
      unit: next,
      length: conv(stack.length),
      height: conv(stack.height),
      width: conv(stack.width),
    });
  };

  const addStack = () =>
    set({ stacks: [...input.stacks, createStack()] });

  const duplicateStack = (id: string) => {
    const src = input.stacks.find((s) => s.id === id);
    if (!src) return;
    set({
      stacks: [
        ...input.stacks,
        createStack({
          length: src.length,
          height: src.height,
          width: src.width,
          unit: src.unit,
        }),
      ],
    });
  };

  const removeStack = (id: string) => {
    if (input.stacks.length <= 1) return;
    set({ stacks: input.stacks.filter((s) => s.id !== id) });
  };

  const setMoisture = (m: MoistureCondition) => {
    const patch: Partial<CordOfWoodInput> = { moisture: m };
    if (m !== 'custom') {
      patch.weightPerCordLb = String(ILLUSTRATIVE_WEIGHT_LB_PER_CORD[m]);
    }
    set(patch);
  };

  return (
    <div className="space-y-4">
      <div>
        <p className={labelClass}>
          Firewood stack dimensions
          <InfoTooltip content="V = L × H × W. A US full cord is 128 ft³ of stacked wood." />
        </p>
        <div className="space-y-3">
          {input.stacks.map((stack, index) => {
            const se = errors.stacks?.[stack.id];
            return (
              <div
                key={stack.id}
                className="rounded-xl border border-border bg-muted/10 p-3"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-accent">
                    Stack {index + 1}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <select
                      className={`${selectClass} w-[5.5rem]`}
                      value={stack.unit}
                      onChange={(e) =>
                        switchStackUnit(stack.id, e.target.value as LengthUnit)
                      }
                      aria-label={`Stack ${index + 1} unit`}
                    >
                      {LENGTH_UNITS.map((u) => (
                        <option key={u} value={u}>
                          {LENGTH_UNIT_LABELS[u]}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="text-xs font-medium text-primary underline"
                      onClick={() => duplicateStack(stack.id)}
                    >
                      Duplicate
                    </button>
                    {input.stacks.length > 1 ? (
                      <button
                        type="button"
                        className="text-xs font-medium text-rose-600 underline"
                        onClick={() => removeStack(stack.id)}
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      ['length', 'Length', se?.length],
                      ['height', 'Height', se?.height],
                      ['width', 'Width / depth', se?.width],
                    ] as const
                  ).map(([key, label, err]) => (
                    <div key={key}>
                      <label
                        className={labelClass}
                        htmlFor={`${stack.id}-${key}`}
                      >
                        {label}
                      </label>
                      <FieldShell error={err}>
                        <input
                          id={`${stack.id}-${key}`}
                          className={inputClass}
                          inputMode="decimal"
                          value={stack[key]}
                          onChange={(e) =>
                            updateStack(stack.id, { [key]: e.target.value })
                          }
                        />
                      </FieldShell>
                      {err ? (
                        <p className="mt-1 text-xs text-rose-600">{err}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          className="mt-2 text-xs font-medium text-primary underline"
          onClick={addStack}
        >
          Add another stack
        </button>
      </div>

      <div>
        <label className={labelClass} htmlFor="cord-log">
          Reference log length (face cord)
          <InfoTooltip content="Face cord depth = one log length. Default example uses 16 in." />
        </label>
        <select
          id="cord-log"
          className={selectClass}
          value={input.logLengthPreset}
          onChange={(e) => set({ logLengthPreset: e.target.value })}
        >
          {LOG_LENGTH_PRESETS.map((n) => (
            <option key={n} value={String(n)}>
              {n} inches
            </option>
          ))}
          <option value="custom">Custom length</option>
        </select>
        {input.logLengthPreset === 'custom' ? (
          <div className="mt-2">
            <FieldShell error={errors.customLogLengthIn}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.customLogLengthIn}
                onChange={(e) => set({ customLogLengthIn: e.target.value })}
                placeholder="Log length in inches"
                aria-label="Custom log length inches"
              />
            </FieldShell>
            {errors.customLogLengthIn ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.customLogLengthIn}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showCost: !input.showCost })}
        >
          {input.showCost ? 'Hide' : 'Show'} firewood cost
        </button>
      </div>

      {input.showCost ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <CurrencySelect
            value={input.currency}
            onChange={(c: SupportedCurrency) => set({ currency: c })}
          />
          <p className="text-xs text-muted-foreground">
            {CURRENCY_DENOMINATION_NOTE}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="cord-price">
                Price
              </label>
              <FieldShell error={errors.price}>
                <input
                  id="cord-price"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.price}
                  onChange={(e) => set({ price: e.target.value })}
                />
              </FieldShell>
              {errors.price ? (
                <p className="mt-1 text-xs text-rose-600">{errors.price}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="cord-pricing-unit">
                Pricing unit
              </label>
              <select
                id="cord-pricing-unit"
                className={selectClass}
                value={input.pricingUnit}
                onChange={(e) =>
                  set({ pricingUnit: e.target.value as PricingUnit })
                }
              >
                {(Object.keys(PRICING_UNIT_LABELS) as PricingUnit[]).map(
                  (u) => (
                    <option key={u} value={u}>
                      {PRICING_UNIT_LABELS[u]}
                    </option>
                  ),
                )}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="cord-delivery">
                Delivery
              </label>
              <FieldShell error={errors.delivery}>
                <input
                  id="cord-delivery"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.delivery}
                  onChange={(e) => set({ delivery: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="cord-stack-fee">
                Stacking fee
              </label>
              <FieldShell error={errors.stackingFee}>
                <input
                  id="cord-stack-fee"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.stackingFee}
                  onChange={(e) => set({ stackingFee: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="cord-other">
                Other fees
              </label>
              <FieldShell error={errors.otherFees}>
                <input
                  id="cord-other"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.otherFees}
                  onChange={(e) => set({ otherFees: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="cord-tax">
                Tax % (on wood + fees)
              </label>
              <FieldShell error={errors.taxRate}>
                <input
                  id="cord-tax"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.taxRate}
                  onChange={(e) => set({ taxRate: e.target.value })}
                />
              </FieldShell>
            </div>
          </div>
        </div>
      ) : null}

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showAdvanced: !input.showAdvanced })}
        >
          {input.showAdvanced ? 'Hide' : 'Show'} wood type / weight
        </button>
      </div>

      {input.showAdvanced ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="cord-wood">
                Wood type
              </label>
              <select
                id="cord-wood"
                className={selectClass}
                value={input.woodType}
                onChange={(e) =>
                  set({ woodType: e.target.value as WoodType })
                }
              >
                {(Object.keys(WOOD_TYPE_LABELS) as WoodType[]).map((w) => (
                  <option key={w} value={w}>
                    {WOOD_TYPE_LABELS[w]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="cord-moisture">
                Moisture
              </label>
              <select
                id="cord-moisture"
                className={selectClass}
                value={input.moisture}
                onChange={(e) =>
                  setMoisture(e.target.value as MoistureCondition)
                }
              >
                {(Object.keys(MOISTURE_LABELS) as MoistureCondition[]).map(
                  (m) => (
                    <option key={m} value={m}>
                      {MOISTURE_LABELS[m]}
                    </option>
                  ),
                )}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="cord-weight">
                Weight per full cord (lb)
              </label>
              <FieldShell error={errors.weightPerCordLb}>
                <input
                  id="cord-weight"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.weightPerCordLb}
                  onChange={(e) => set({ weightPerCordLb: e.target.value })}
                />
              </FieldShell>
              <p className="mt-1 text-xs text-muted-foreground">
                Illustrative editable assumption—not a universal species weight.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="text-xs font-medium text-primary underline"
            onClick={() => set({ showEnergy: !input.showEnergy })}
          >
            {input.showEnergy ? 'Hide' : 'Show'} heating energy estimate
          </button>
          {input.showEnergy ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="cord-energy">
                  Energy per full cord
                </label>
                <FieldShell error={errors.energyPerCord}>
                  <input
                    id="cord-energy"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.energyPerCord}
                    onChange={(e) => set({ energyPerCord: e.target.value })}
                  />
                </FieldShell>
              </div>
              <div>
                <label className={labelClass} htmlFor="cord-eunit">
                  Energy unit
                </label>
                <select
                  id="cord-eunit"
                  className={selectClass}
                  value={input.energyUnit}
                  onChange={(e) =>
                    set({ energyUnit: e.target.value as EnergyUnit })
                  }
                >
                  <option value="btu">BTU</option>
                  <option value="mmbtu">Million BTU</option>
                  <option value="kwh">kWh</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="cord-eff">
                  Stove efficiency % (optional)
                </label>
                <FieldShell error={errors.stoveEfficiency}>
                  <input
                    id="cord-eff"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.stoveEfficiency}
                    onChange={(e) => set({ stoveEfficiency: e.target.value })}
                  />
                </FieldShell>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
