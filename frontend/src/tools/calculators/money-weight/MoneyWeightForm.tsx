'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  ALL_DENOMINATIONS,
  QUANTITY_BILL_IDS,
  QUANTITY_COIN_IDS,
  QUANTITY_FIELD_LABELS,
  MONEY_WEIGHT_SPEC_VERSION,
} from './denominations';
import {
  AMOUNT_FIT_LABELS,
  CALC_MODE_LABELS,
  PENNY_TYPE_LABELS,
  WEIGHT_UNIT_LABELS,
  type AmountFitMode,
  type CalcMode,
  type MoneyWeightFieldErrors,
  type MoneyWeightInput,
  type PennyType,
  type WeightUnit,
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
  input: MoneyWeightInput;
  errors: MoneyWeightFieldErrors;
  onChange: (next: MoneyWeightInput) => void;
}

export function MoneyWeightForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<MoneyWeightInput>) =>
    onChange({ ...input, ...patch });

  const setQty = (key: keyof MoneyWeightInput['quantities'], value: string) =>
    set({ quantities: { ...input.quantities, [key]: value } });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Want to know how much some amount of money would weigh in different
        bills and coins? Coin masses follow US Mint circulating specs (
        {MONEY_WEIGHT_SPEC_VERSION}); banknote mass is ~1 g/note (estimate).
      </p>

      <div>
        <p className={`${labelClass} mb-2`}>Calculation mode</p>
        <div className="grid gap-2">
          {(Object.keys(CALC_MODE_LABELS) as CalcMode[]).map((m) => (
            <label
              key={m}
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="mw-mode"
                className={checkClass}
                checked={input.mode === m}
                onChange={() => set({ mode: m })}
              />
              {CALC_MODE_LABELS[m]}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="mw-display-unit">
          Primary display unit
        </label>
        <select
          id="mw-display-unit"
          className={selectClass}
          value={input.displayUnit}
          onChange={(e) =>
            set({ displayUnit: e.target.value as WeightUnit })
          }
        >
          {(Object.keys(WEIGHT_UNIT_LABELS) as WeightUnit[]).map((u) => (
            <option key={u} value={u}>
              {WEIGHT_UNIT_LABELS[u]}
            </option>
          ))}
        </select>
      </div>

      {input.mode === 'fromDenominations' ? (
        <>
          <section className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">1¢ coin type</h3>
            <div className="mt-2 grid gap-2">
              {(Object.keys(PENNY_TYPE_LABELS) as PennyType[]).map((t) => (
                <label
                  key={t}
                  className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="mw-penny"
                    className={checkClass}
                    checked={input.pennyType === t}
                    onChange={() => set({ pennyType: t })}
                  />
                  {PENNY_TYPE_LABELS[t]}
                </label>
              ))}
            </div>
          </section>

          <section className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">Coins</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {QUANTITY_COIN_IDS.map((id) => (
                <div key={id}>
                  <label className={labelClass} htmlFor={`mw-q-${id}`}>
                    {QUANTITY_FIELD_LABELS[id]}
                  </label>
                  <FieldShell error={errors[`qty-${id}`]}>
                    <input
                      id={`mw-q-${id}`}
                      className={inputClass}
                      inputMode="numeric"
                      value={input.quantities[id]}
                      onChange={(e) => setQty(id, e.target.value)}
                    />
                  </FieldShell>
                  {errors[`qty-${id}`] ? (
                    <p className="mt-1 text-xs text-rose-600" role="alert">
                      {errors[`qty-${id}`]}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          <section className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">Banknotes</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Weight ≈ 1 g per note (approximate).
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {QUANTITY_BILL_IDS.map((id) => (
                <div key={id}>
                  <label className={labelClass} htmlFor={`mw-q-${id}`}>
                    {QUANTITY_FIELD_LABELS[id]}
                  </label>
                  <FieldShell error={errors[`qty-${id}`]}>
                    <input
                      id={`mw-q-${id}`}
                      className={inputClass}
                      inputMode="numeric"
                      value={input.quantities[id]}
                      onChange={(e) => setQty(id, e.target.value)}
                    />
                  </FieldShell>
                  {errors[`qty-${id}`] ? (
                    <p className="mt-1 text-xs text-rose-600" role="alert">
                      {errors[`qty-${id}`]}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}

      {input.mode === 'fromAmount' ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Amount → weight
          </h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="mw-amount">
                Amount (USD)
                <InfoTooltip content="Whole dollars or up to two decimal places. Exact mode requires divisibility by the denomination." />
              </label>
              <FieldShell error={errors.amountDollars}>
                <input
                  id="mw-amount"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.amountDollars}
                  onChange={(e) => set({ amountDollars: e.target.value })}
                />
              </FieldShell>
              {errors.amountDollars ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors.amountDollars}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="mw-amt-denom">
                Denomination
              </label>
              <select
                id="mw-amt-denom"
                className={selectClass}
                value={input.amountDenomId}
                onChange={(e) => set({ amountDenomId: e.target.value })}
              >
                {ALL_DENOMINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
              {errors.amountDenomId ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.amountDenomId}
                </p>
              ) : null}
            </div>
            <div>
              <p className={`${labelClass} mb-2`}>Fit mode</p>
              <div className="grid gap-2">
                {(Object.keys(AMOUNT_FIT_LABELS) as AmountFitMode[]).map(
                  (f) => (
                    <label
                      key={f}
                      className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
                    >
                      <input
                        type="radio"
                        name="mw-fit"
                        className={checkClass}
                        checked={input.amountFit === f}
                        onChange={() => set({ amountFit: f })}
                      />
                      {AMOUNT_FIT_LABELS[f]}
                    </label>
                  )
                )}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {input.mode === 'fromWeight' ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Weight → estimated value
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Estimate only—weight does not authenticate currency.
          </p>
          <div className="mt-3 space-y-3">
            <div className="flex gap-2">
              <FieldShell error={errors.weightValue}>
                <input
                  id="mw-wval"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.weightValue}
                  onChange={(e) => set({ weightValue: e.target.value })}
                  aria-label="Weight value"
                />
              </FieldShell>
              <select
                className={`${selectClass} w-[7.5rem] shrink-0`}
                value={input.weightUnit}
                onChange={(e) =>
                  set({ weightUnit: e.target.value as WeightUnit })
                }
                aria-label="Weight unit"
              >
                {(Object.keys(WEIGHT_UNIT_LABELS) as WeightUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            {errors.weightValue ? (
              <p className="text-xs text-rose-600" role="alert">
                {errors.weightValue}
              </p>
            ) : null}
            <div>
              <label className={labelClass} htmlFor="mw-wdenom">
                Assumed denomination
              </label>
              <select
                id="mw-wdenom"
                className={selectClass}
                value={input.weightDenomId}
                onChange={(e) => set({ weightDenomId: e.target.value })}
              >
                {ALL_DENOMINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>
      ) : null}

      <section className={sectionClass}>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.showCompare}
            onChange={(e) => set({ showCompare: e.target.checked })}
          />
          Compare weight of different denominations
        </label>
        {input.showCompare ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="mw-cmp">
              Compare amount (USD)
            </label>
            <FieldShell error={errors.compareAmountDollars}>
              <input
                id="mw-cmp"
                className={inputClass}
                inputMode="decimal"
                value={input.compareAmountDollars}
                onChange={(e) =>
                  set({ compareAmountDollars: e.target.value })
                }
              />
            </FieldShell>
            {errors.compareAmountDollars ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.compareAmountDollars}
              </p>
            ) : null}
          </div>
        ) : null}
      </section>
    </div>
  );
}
