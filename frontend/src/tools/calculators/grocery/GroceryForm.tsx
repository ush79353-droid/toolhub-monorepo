'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  CATEGORY_LABELS,
  HOUSEHOLD_TYPE_LABELS,
  MAX_ITEMS,
  PERIOD_LABELS,
  UNIT_LABELS,
  createGroceryItem,
  type DiscountType,
  type GroceryCategory,
  type GroceryFieldErrors,
  type GroceryInput,
  type GroceryItemInput,
  type GroceryMode,
  type GroceryPeriod,
  type GroceryResult,
  type HouseholdType,
  type MeasureUnit,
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

interface Props {
  input: GroceryInput;
  errors: GroceryFieldErrors;
  result: GroceryResult | null;
  onChange: (next: GroceryInput) => void;
}

export function GroceryForm({
  input,
  errors,
  result: _result,
  onChange,
}: Props) {
  void _result;
  const set = (patch: Partial<GroceryInput>) =>
    onChange({ ...input, ...patch });

  const setHouseholdType = (householdType: HouseholdType) => {
    if (householdType === 'individual')
      set({ householdType, adults: '1', children: '0' });
    else if (householdType === 'couple')
      set({ householdType, adults: '2', children: '0' });
    else set({ householdType, adults: input.adults || '2', children: input.children || '1' });
  };

  const updateItem = (id: string, patch: Partial<GroceryItemInput>) => {
    set({
      items: input.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    });
  };

  const addItem = () => {
    if (input.items.length >= MAX_ITEMS) return;
    set({
      items: [
        ...input.items,
        createGroceryItem({ name: `Item ${input.items.length + 1}` }),
      ],
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ['budget', 'Grocery Budget Planner'],
            ['shopping', 'Shopping Cost Calculator'],
          ] as const
        ).map(([mode, label]) => (
          <button
            key={mode}
            type="button"
            onClick={() => set({ mode: mode as GroceryMode })}
            className={`h-11 rounded-lg border text-sm font-medium ${
              input.mode === mode
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border bg-white text-muted-foreground'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div>
        <label className={labelClass} htmlFor="groc-currency">
          Currency
          <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
        </label>
        <CurrencySelect
          id="groc-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {CURRENCY_DENOMINATION_NOTE}
        </p>
      </div>

      <section className={sectionClass} aria-labelledby="groc-hh">
        <h3 id="groc-hh" className="text-sm font-semibold text-accent">
          Household
        </h3>
        <div className="mt-3 flex flex-wrap gap-3">
          {(Object.keys(HOUSEHOLD_TYPE_LABELS) as HouseholdType[]).map((t) => (
            <label key={t} className="flex items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="household-type"
                checked={input.householdType === t}
                onChange={() => setHouseholdType(t)}
              />
              {HOUSEHOLD_TYPE_LABELS[t]}
            </label>
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="groc-adults">
              Adults
            </label>
            <FieldShell error={errors.adults}>
              <input
                id="groc-adults"
                className={inputClass}
                inputMode="numeric"
                value={input.adults}
                onChange={(e) => set({ adults: e.target.value })}
              />
            </FieldShell>
            {errors.adults ? (
              <p className="mt-1 text-xs text-rose-600">{errors.adults}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="groc-children">
              Children
            </label>
            <FieldShell error={errors.children}>
              <input
                id="groc-children"
                className={inputClass}
                inputMode="numeric"
                value={input.children}
                onChange={(e) => set({ children: e.target.value })}
              />
            </FieldShell>
            {errors.children ? (
              <p className="mt-1 text-xs text-rose-600">{errors.children}</p>
            ) : null}
          </div>
        </div>
      </section>

      {input.mode === 'budget' ? (
        <>
          <section className={sectionClass} aria-labelledby="groc-budget">
            <h3 id="groc-budget" className="text-sm font-semibold text-accent">
              Income &amp; grocery budget
            </h3>
            <div className="mt-3 space-y-3">
              <div>
                <label className={labelClass} htmlFor="groc-income">
                  Monthly household income (optional)
                </label>
                <FieldShell error={errors.monthlyIncome}>
                  <input
                    id="groc-income"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.monthlyIncome}
                    onChange={(e) => set({ monthlyIncome: e.target.value })}
                  />
                </FieldShell>
                {errors.monthlyIncome ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.monthlyIncome}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="groc-pct">
                  Grocery budget % of income
                  <InfoTooltip content="Customizable budgeting assumption — not a universal recommendation." />
                </label>
                <FieldShell error={errors.budgetPercentage}>
                  <input
                    id="groc-pct"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.budgetPercentage}
                    onChange={(e) => set({ budgetPercentage: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">%</span>
                </FieldShell>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  className="mt-2 w-full"
                  value={Number(input.budgetPercentage) || 0}
                  onChange={(e) => set({ budgetPercentage: e.target.value })}
                  aria-label="Budget percentage slider"
                />
                {errors.budgetPercentage ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.budgetPercentage}
                  </p>
                ) : null}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="groc-spend">
                    Current grocery spending
                  </label>
                  <FieldShell error={errors.spendingAmount}>
                    <input
                      id="groc-spend"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.spendingAmount}
                      onChange={(e) => set({ spendingAmount: e.target.value })}
                    />
                  </FieldShell>
                  {errors.spendingAmount ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.spendingAmount}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className={labelClass} htmlFor="groc-period">
                    Spending frequency
                  </label>
                  <select
                    id="groc-period"
                    className={selectClass}
                    value={input.spendingPeriod}
                    onChange={(e) =>
                      set({
                        spendingPeriod: e.target.value as GroceryPeriod,
                      })
                    }
                  >
                    {(Object.keys(PERIOD_LABELS) as GroceryPeriod[]).map((p) => (
                      <option key={p} value={p}>
                        {PERIOD_LABELS[p]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </section>

          <section className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Optional analysis
            </h3>
            <div className="mt-3 space-y-3">
              <label className="flex items-center gap-2 text-sm text-accent">
                <input
                  type="checkbox"
                  checked={input.showMealBudget}
                  onChange={(e) => set({ showMealBudget: e.target.checked })}
                />
                Estimate average budget per meal
              </label>
              {input.showMealBudget ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="meals">
                      Meals / day
                    </label>
                    <FieldShell error={errors.mealsPerDay}>
                      <input
                        id="meals"
                        className={inputClass}
                        inputMode="decimal"
                        value={input.mealsPerDay}
                        onChange={(e) => set({ mealsPerDay: e.target.value })}
                      />
                    </FieldShell>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="mdays">
                      Days / month
                    </label>
                    <FieldShell error={errors.mealDaysPerMonth}>
                      <input
                        id="mdays"
                        className={inputClass}
                        inputMode="decimal"
                        value={input.mealDaysPerMonth}
                        onChange={(e) =>
                          set({ mealDaysPerMonth: e.target.value })
                        }
                      />
                    </FieldShell>
                  </div>
                </div>
              ) : null}
              <label className="flex items-center gap-2 text-sm text-accent">
                <input
                  type="checkbox"
                  checked={input.showSavings}
                  onChange={(e) => set({ showSavings: e.target.checked })}
                />
                Compare current vs target spending
              </label>
              {input.showSavings ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="target">
                      Target spending
                    </label>
                    <FieldShell error={errors.targetSpending}>
                      <input
                        id="target"
                        className={inputClass}
                        inputMode="decimal"
                        value={input.targetSpending}
                        onChange={(e) =>
                          set({ targetSpending: e.target.value })
                        }
                      />
                    </FieldShell>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="sav-period">
                      Target period
                    </label>
                    <select
                      id="sav-period"
                      className={selectClass}
                      value={input.savingsPeriod}
                      onChange={(e) =>
                        set({
                          savingsPeriod: e.target.value as GroceryPeriod,
                        })
                      }
                    >
                      {(Object.keys(PERIOD_LABELS) as GroceryPeriod[]).map(
                        (p) => (
                          <option key={p} value={p}>
                            {PERIOD_LABELS[p]}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        </>
      ) : (
        <>
          <section className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Shopping budget (optional)
            </h3>
            <div className="mt-3">
              <FieldShell error={errors.shoppingBudget}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  placeholder="Trip budget"
                  value={input.shoppingBudget}
                  onChange={(e) => set({ shoppingBudget: e.target.value })}
                />
              </FieldShell>
            </div>
          </section>

          {input.items.map((item, index) => {
            const rowErr = errors.items?.[item.id] ?? {};
            return (
              <section key={item.id} className={sectionClass}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-accent">
                    Item #{index + 1}
                  </h3>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="text-xs text-primary underline"
                      onClick={() => {
                        if (input.items.length >= MAX_ITEMS) return;
                        const { id: _id, ...rest } = item;
                        void _id;
                        set({
                          items: [
                            ...input.items,
                            createGroceryItem({
                              ...rest,
                              name: `${item.name} (copy)`,
                            }),
                          ],
                        });
                      }}
                    >
                      Duplicate
                    </button>
                    <button
                      type="button"
                      className="text-xs text-rose-600 underline"
                      onClick={() =>
                        set({
                          items: input.items.filter((i) => i.id !== item.id),
                        })
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="mt-3 space-y-3">
                  <div>
                    <label className={labelClass}>Name</label>
                    <FieldShell error={rowErr.name}>
                      <input
                        className={inputClass}
                        value={item.name}
                        onChange={(e) =>
                          updateItem(item.id, { name: e.target.value })
                        }
                      />
                    </FieldShell>
                  </div>
                  <div>
                    <label className={labelClass}>Category</label>
                    <select
                      className={selectClass}
                      value={item.category}
                      onChange={(e) =>
                        updateItem(item.id, {
                          category: e.target.value as GroceryCategory,
                        })
                      }
                    >
                      {(Object.keys(CATEGORY_LABELS) as GroceryCategory[]).map(
                        (c) => (
                          <option key={c} value={c}>
                            {CATEGORY_LABELS[c]}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className={labelClass}>Quantity</label>
                      <FieldShell error={rowErr.quantity}>
                        <input
                          className={inputClass}
                          inputMode="decimal"
                          value={item.quantity}
                          onChange={(e) =>
                            updateItem(item.id, { quantity: e.target.value })
                          }
                        />
                      </FieldShell>
                    </div>
                    <div>
                      <label className={labelClass}>Unit</label>
                      <select
                        className={selectClass}
                        value={item.unit}
                        onChange={(e) =>
                          updateItem(item.id, {
                            unit: e.target.value as MeasureUnit,
                          })
                        }
                      >
                        {(Object.keys(UNIT_LABELS) as MeasureUnit[]).map(
                          (u) => (
                            <option key={u} value={u}>
                              {UNIT_LABELS[u]}
                            </option>
                          ),
                        )}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Unit price</label>
                      <FieldShell error={rowErr.unitPrice}>
                        <input
                          className={inputClass}
                          inputMode="decimal"
                          value={item.unitPrice}
                          onChange={(e) =>
                            updateItem(item.id, { unitPrice: e.target.value })
                          }
                        />
                      </FieldShell>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className={labelClass}>Discount type</label>
                      <select
                        className={selectClass}
                        value={item.discountType}
                        onChange={(e) =>
                          updateItem(item.id, {
                            discountType: e.target.value as DiscountType,
                          })
                        }
                      >
                        <option value="percentage">Percent</option>
                        <option value="fixed">Fixed amount</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Discount</label>
                      <FieldShell error={rowErr.discountValue}>
                        <input
                          className={inputClass}
                          inputMode="decimal"
                          value={item.discountValue}
                          onChange={(e) =>
                            updateItem(item.id, {
                              discountValue: e.target.value,
                            })
                          }
                        />
                      </FieldShell>
                    </div>
                    <div>
                      <label className={labelClass}>Tax %</label>
                      <FieldShell error={rowErr.taxRate}>
                        <input
                          className={inputClass}
                          inputMode="decimal"
                          value={item.taxRate}
                          onChange={(e) =>
                            updateItem(item.id, { taxRate: e.target.value })
                          }
                        />
                      </FieldShell>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Notes</label>
                    <FieldShell>
                      <input
                        className={inputClass}
                        value={item.notes}
                        onChange={(e) =>
                          updateItem(item.id, { notes: e.target.value })
                        }
                      />
                    </FieldShell>
                  </div>
                </div>
              </section>
            );
          })}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="h-10 rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent"
              onClick={addItem}
              disabled={input.items.length >= MAX_ITEMS}
            >
              Add grocery item
            </button>
            <button
              type="button"
              className="h-10 rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent"
              onClick={() => set({ items: [] })}
            >
              Clear shopping list
            </button>
          </div>

          <section className={sectionClass}>
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.showPriceCompare}
                onChange={(e) => set({ showPriceCompare: e.target.checked })}
              />
              Compare unit prices between two stores
            </label>
            {input.showPriceCompare ? (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <input
                    className={selectClass}
                    value={input.storeAName}
                    onChange={(e) => set({ storeAName: e.target.value })}
                    placeholder="Store A"
                  />
                  <FieldShell error={errors.storeAPrice}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      placeholder="Package price"
                      value={input.storeAPrice}
                      onChange={(e) => set({ storeAPrice: e.target.value })}
                    />
                  </FieldShell>
                  <FieldShell error={errors.storeAQty}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      placeholder="Package quantity"
                      value={input.storeAQty}
                      onChange={(e) => set({ storeAQty: e.target.value })}
                    />
                  </FieldShell>
                </div>
                <div className="space-y-2">
                  <input
                    className={selectClass}
                    value={input.storeBName}
                    onChange={(e) => set({ storeBName: e.target.value })}
                    placeholder="Store B"
                  />
                  <FieldShell error={errors.storeBPrice}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      placeholder="Package price"
                      value={input.storeBPrice}
                      onChange={(e) => set({ storeBPrice: e.target.value })}
                    />
                  </FieldShell>
                  <FieldShell error={errors.storeBQty}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      placeholder="Package quantity"
                      value={input.storeBQty}
                      onChange={(e) => set({ storeBQty: e.target.value })}
                    />
                  </FieldShell>
                </div>
              </div>
            ) : null}
          </section>
        </>
      )}

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
