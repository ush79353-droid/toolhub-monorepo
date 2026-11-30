'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { TableSeatingDiagram } from './TableSeatingDiagram';
import { roundCm } from './calculation';
import {
  COMFORT_CM,
  COMFORT_LABELS,
  EVENT_TYPE_LABELS,
  MAX_TABLE_GROUPS,
  MODE_LABELS,
  SHAPE_LABELS,
  SIDE_CONFIG_LABELS,
  UNIT_LABELS,
  createTableGroup,
  type CalcMode,
  type ComfortPreset,
  type DiscountType,
  type EventType,
  type HowManyTablesFieldErrors,
  type HowManyTablesInput,
  type HowManyTablesResult,
  type LengthUnit,
  type SideConfig,
  type TableShape,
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
  input: HowManyTablesInput;
  errors: HowManyTablesFieldErrors;
  result: HowManyTablesResult | null;
  onChange: (next: HowManyTablesInput) => void;
}

export function HowManyTablesForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<HowManyTablesInput>) =>
    onChange({ ...input, ...patch });

  const setComfort = (comfort: ComfortPreset) => {
    if (comfort === 'custom') {
      set({ comfort });
      return;
    }
    set({
      comfort,
      spacePerPerson: String(COMFORT_CM[comfort]),
      spaceUnit: 'cm',
    });
  };

  const dimLabel = (cm: number | null | undefined, unit: LengthUnit) => {
    if (cm == null || !Number.isFinite(cm)) return undefined;
    if (unit === 'cm') return `${roundCm(cm)} cm`;
    return `${roundCm(cm)} cm`;
  };

  return (
    <div className="space-y-4">
      <div>
        <p className={`${labelClass} mb-2`}>Calculation mode</p>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(MODE_LABELS) as CalcMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => set({ mode })}
              className={`h-11 rounded-lg border px-2 text-sm font-medium ${
                input.mode === mode
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
            >
              {MODE_LABELS[mode]}
            </button>
          ))}
        </div>
      </div>

      {input.mode !== 'mixed-tables' ? (
        <div>
          <p className={`${labelClass} mb-2`}>Table shape</p>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(SHAPE_LABELS) as TableShape[]).map((shape) => (
              <button
                key={shape}
                type="button"
                onClick={() => set({ shape })}
                className={`h-11 rounded-lg border text-sm font-medium ${
                  input.shape === shape
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                {SHAPE_LABELS[shape]}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Space per person
          <span className="ml-1 font-normal text-muted-foreground">
            (planning assumption)
          </span>
        </h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="hmt-comfort">
              Comfort preset
            </label>
            <select
              id="hmt-comfort"
              className={selectClass}
              value={input.comfort}
              onChange={(e) => setComfort(e.target.value as ComfortPreset)}
            >
              {(Object.keys(COMFORT_LABELS) as ComfortPreset[]).map((k) => (
                <option key={k} value={k}>
                  {COMFORT_LABELS[k]}
                </option>
              ))}
            </select>
          </div>
          {input.comfort === 'custom' ? (
            <div>
              <label className={labelClass} htmlFor="hmt-space">
                Custom space
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell error={errors.spacePerPerson}>
                  <input
                    id="hmt-space"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.spacePerPerson}
                    onChange={(e) =>
                      set({
                        spacePerPerson: e.target.value,
                        comfort: 'custom',
                      })
                    }
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[4.5rem]`}
                  value={input.spaceUnit}
                  onChange={(e) =>
                    set({ spaceUnit: e.target.value as LengthUnit })
                  }
                >
                  {(Object.keys(UNIT_LABELS) as LengthUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.spacePerPerson ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.spacePerPerson}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      {(input.mode === 'seating-capacity' ||
        input.mode === 'tables-needed') &&
      input.shape === 'rectangular' ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Rectangular dimensions
          </h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="hmt-length">
                Table length
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell error={errors.length}>
                  <input
                    id="hmt-length"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.length}
                    onChange={(e) => set({ length: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[4.5rem]`}
                  value={input.lengthUnit}
                  onChange={(e) =>
                    set({ lengthUnit: e.target.value as LengthUnit })
                  }
                >
                  {(Object.keys(UNIT_LABELS) as LengthUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.length ? (
                <p className="mt-1 text-xs text-rose-600">{errors.length}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="hmt-width">
                Table width
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell error={errors.width}>
                  <input
                    id="hmt-width"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.width}
                    onChange={(e) => set({ width: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[4.5rem]`}
                  value={input.widthUnit}
                  onChange={(e) =>
                    set({ widthUnit: e.target.value as LengthUnit })
                  }
                >
                  {(Object.keys(UNIT_LABELS) as LengthUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.width ? (
                <p className="mt-1 text-xs text-rose-600">{errors.width}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="hmt-sides">
                Seating sides
              </label>
              <select
                id="hmt-sides"
                className={selectClass}
                value={input.sideConfig}
                onChange={(e) =>
                  set({ sideConfig: e.target.value as SideConfig })
                }
              >
                {(Object.keys(SIDE_CONFIG_LABELS) as SideConfig[]).map((k) => (
                  <option key={k} value={k}>
                    {SIDE_CONFIG_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>
            {input.sideConfig === 'custom' ? (
              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="hmt-long-sides">
                    Accessible long sides
                  </label>
                  <select
                    id="hmt-long-sides"
                    className={selectClass}
                    value={input.accessibleLongSides}
                    onChange={(e) =>
                      set({
                        accessibleLongSides: e.target.value as '0' | '1' | '2',
                      })
                    }
                  >
                    <option value="0">0</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="hmt-ends">
                    Accessible ends
                  </label>
                  <select
                    id="hmt-ends"
                    className={selectClass}
                    value={input.accessibleEnds}
                    onChange={(e) =>
                      set({
                        accessibleEnds: e.target.value as '0' | '1' | '2',
                      })
                    }
                  >
                    <option value="0">0</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>
              </div>
            ) : null}
            {(input.sideConfig === 'long-and-ends' ||
              (input.sideConfig === 'custom' &&
                input.accessibleEnds !== '0')) && (
              <div>
                <label className={labelClass} htmlFor="hmt-seats-end">
                  Seats per end
                </label>
                <FieldShell error={errors.seatsPerEnd}>
                  <input
                    id="hmt-seats-end"
                    className={inputClass}
                    inputMode="numeric"
                    value={input.seatsPerEnd}
                    onChange={(e) => set({ seatsPerEnd: e.target.value })}
                  />
                </FieldShell>
                {errors.seatsPerEnd ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.seatsPerEnd}
                  </p>
                ) : null}
              </div>
            )}
          </div>
        </section>
      ) : null}

      {(input.mode === 'seating-capacity' ||
        input.mode === 'tables-needed') &&
      input.shape === 'round' ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Round table diameter
          </h3>
          <div className="mt-3">
            <label className={labelClass} htmlFor="hmt-diameter">
              Diameter
            </label>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <FieldShell error={errors.diameter}>
                <input
                  id="hmt-diameter"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.diameter}
                  onChange={(e) => set({ diameter: e.target.value })}
                />
              </FieldShell>
              <select
                className={`${selectClass} w-[4.5rem]`}
                value={input.diameterUnit}
                onChange={(e) =>
                  set({ diameterUnit: e.target.value as LengthUnit })
                }
              >
                {(Object.keys(UNIT_LABELS) as LengthUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
            {errors.diameter ? (
              <p className="mt-1 text-xs text-rose-600">{errors.diameter}</p>
            ) : null}
          </div>
        </section>
      ) : null}

      {input.mode === 'required-table-size' ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Required seating
          </h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="hmt-req-seats">
                Required seats
              </label>
              <FieldShell error={errors.requiredSeats}>
                <input
                  id="hmt-req-seats"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.requiredSeats}
                  onChange={(e) => set({ requiredSeats: e.target.value })}
                />
              </FieldShell>
              {errors.requiredSeats ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.requiredSeats}
                </p>
              ) : null}
            </div>
            {input.shape === 'rectangular' ? (
              <div>
                <label className={labelClass} htmlFor="hmt-req-sides">
                  Side configuration
                </label>
                <select
                  id="hmt-req-sides"
                  className={selectClass}
                  value={input.sideConfig}
                  onChange={(e) =>
                    set({ sideConfig: e.target.value as SideConfig })
                  }
                >
                  {(Object.keys(SIDE_CONFIG_LABELS) as SideConfig[]).map(
                    (k) => (
                      <option key={k} value={k}>
                        {SIDE_CONFIG_LABELS[k]}
                      </option>
                    )
                  )}
                </select>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {input.mode === 'tables-needed' || input.mode === 'mixed-tables' ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Guests</h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="hmt-event">
                Event type
              </label>
              <select
                id="hmt-event"
                className={selectClass}
                value={input.eventType}
                onChange={(e) =>
                  set({ eventType: e.target.value as EventType })
                }
              >
                {(Object.keys(EVENT_TYPE_LABELS) as EventType[]).map((k) => (
                  <option key={k} value={k}>
                    {EVENT_TYPE_LABELS[k]}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-muted-foreground">
                Event type is informational — it does not change capacity.
              </p>
            </div>
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.useGuestBreakdown}
                onChange={(e) =>
                  set({ useGuestBreakdown: e.target.checked })
                }
              />
              Break down adults / children / staff
            </label>
            {!input.useGuestBreakdown ? (
              <div>
                <label className={labelClass} htmlFor="hmt-guests">
                  Number of guests
                </label>
                <FieldShell error={errors.guests}>
                  <input
                    id="hmt-guests"
                    className={inputClass}
                    inputMode="numeric"
                    value={input.guests}
                    onChange={(e) => set({ guests: e.target.value })}
                  />
                </FieldShell>
                {errors.guests ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.guests}</p>
                ) : null}
              </div>
            ) : (
              <div className="grid gap-2 sm:grid-cols-3">
                {(
                  [
                    ['adults', 'Adults', errors.adults],
                    ['children', 'Children', errors.children],
                    ['staff', 'Staff seats', errors.staff],
                  ] as const
                ).map(([key, label, err]) => (
                  <div key={key}>
                    <label className={labelClass} htmlFor={`hmt-${key}`}>
                      {label}
                    </label>
                    <FieldShell error={err}>
                      <input
                        id={`hmt-${key}`}
                        className={inputClass}
                        inputMode="numeric"
                        value={input[key]}
                        onChange={(e) => set({ [key]: e.target.value })}
                      />
                    </FieldShell>
                    {err ? (
                      <p className="mt-1 text-xs text-rose-600">{err}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
            {input.mode === 'tables-needed' ? (
              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="hmt-reserved">
                    Reserved seats / table
                  </label>
                  <FieldShell error={errors.reservedSeatsPerTable}>
                    <input
                      id="hmt-reserved"
                      className={inputClass}
                      inputMode="numeric"
                      value={input.reservedSeatsPerTable}
                      onChange={(e) =>
                        set({ reservedSeatsPerTable: e.target.value })
                      }
                    />
                  </FieldShell>
                </div>
                <div>
                  <label className={labelClass} htmlFor="hmt-available">
                    Tables already available
                  </label>
                  <FieldShell error={errors.availableTables}>
                    <input
                      id="hmt-available"
                      className={inputClass}
                      inputMode="numeric"
                      value={input.availableTables}
                      onChange={(e) =>
                        set({ availableTables: e.target.value })
                      }
                    />
                  </FieldShell>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {input.mode === 'mixed-tables' ? (
        <section className={sectionClass}>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-accent">
              Table groups
            </h3>
            <button
              type="button"
              disabled={input.tableGroups.length >= MAX_TABLE_GROUPS}
              onClick={() =>
                set({
                  tableGroups: [
                    ...input.tableGroups,
                    createTableGroup({
                      quantity: '1',
                      seatsPerTable: '8',
                      label: 'Custom group',
                    }),
                  ],
                })
              }
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-accent disabled:opacity-50"
            >
              Add group
            </button>
          </div>
          <div className="mt-3 space-y-3">
            {input.tableGroups.map((g, idx) => {
              const ge = errors.groups?.[g.id];
              return (
                <div
                  key={g.id}
                  className="rounded-lg border border-border bg-white p-3"
                >
                  <div className="flex justify-between">
                    <p className="text-xs text-muted-foreground">
                      Group {idx + 1}
                    </p>
                    <button
                      type="button"
                      className="text-xs text-rose-600"
                      onClick={() =>
                        set({
                          tableGroups: input.tableGroups.filter(
                            (x) => x.id !== g.id
                          ),
                        })
                      }
                    >
                      Remove
                    </button>
                  </div>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className={labelClass} htmlFor={`hmt-g-${g.id}`}>
                        Label
                      </label>
                      <FieldShell error={ge?.label}>
                        <input
                          id={`hmt-g-${g.id}`}
                          className={inputClass}
                          value={g.label}
                          onChange={(e) =>
                            set({
                              tableGroups: input.tableGroups.map((x) =>
                                x.id === g.id
                                  ? { ...x, label: e.target.value }
                                  : x
                              ),
                            })
                          }
                        />
                      </FieldShell>
                    </div>
                    <div>
                      <label className={labelClass}>Shape</label>
                      <select
                        className={selectClass}
                        value={g.shape}
                        onChange={(e) =>
                          set({
                            tableGroups: input.tableGroups.map((x) =>
                              x.id === g.id
                                ? {
                                    ...x,
                                    shape: e.target.value as TableShape,
                                  }
                                : x
                            ),
                          })
                        }
                      >
                        <option value="rectangular">Rectangular</option>
                        <option value="round">Round</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Quantity</label>
                      <FieldShell error={ge?.quantity}>
                        <input
                          className={inputClass}
                          inputMode="numeric"
                          value={g.quantity}
                          onChange={(e) =>
                            set({
                              tableGroups: input.tableGroups.map((x) =>
                                x.id === g.id
                                  ? { ...x, quantity: e.target.value }
                                  : x
                              ),
                            })
                          }
                        />
                      </FieldShell>
                    </div>
                    <div>
                      <label className={labelClass}>Seats / table</label>
                      <FieldShell error={ge?.seatsPerTable}>
                        <input
                          className={inputClass}
                          inputMode="numeric"
                          value={g.seatsPerTable}
                          onChange={(e) =>
                            set({
                              tableGroups: input.tableGroups.map((x) =>
                                x.id === g.id
                                  ? { ...x, seatsPerTable: e.target.value }
                                  : x
                              ),
                            })
                          }
                        />
                      </FieldShell>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3">
          <p className="mb-2 text-xs font-semibold text-accent">
            Seating diagram
          </p>
          <TableSeatingDiagram
            shape={
              input.mode === 'mixed-tables'
                ? (input.tableGroups[0]?.shape ?? 'rectangular')
                : input.shape
            }
            seatCount={result.breakdown.svgSeatCount}
            lengthLabel={dimLabel(result.breakdown.lengthCm, 'cm')}
            widthLabel={dimLabel(result.breakdown.widthCm, 'cm')}
            diameterLabel={dimLabel(result.breakdown.diameterCm, 'cm')}
          />
        </div>
      ) : null}

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Optional rental budget
        </summary>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showRental}
              onChange={(e) => set({ showRental: e.target.checked })}
            />
            Estimate table &amp; chair rental
          </label>
          {input.showRental ? (
            <>
              <div>
                <label className={labelClass} htmlFor="hmt-currency">
                  Currency
                  <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
                </label>
                <CurrencySelect
                  id="hmt-currency"
                  value={input.currency}
                  onChange={(currency: SupportedCurrency) =>
                    set({ currency })
                  }
                />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {(
                  [
                    ['costPerTable', 'Cost per table', errors.costPerTable],
                    ['costPerChair', 'Cost per chair', errors.costPerChair],
                    ['rentalTables', 'Tables to rent (optional)', errors.rentalTables],
                    ['rentalChairs', 'Chairs to rent (optional)', errors.rentalChairs],
                    ['setupFee', 'Setup fee', errors.setupFee],
                    ['deliveryFee', 'Delivery fee', errors.deliveryFee],
                  ] as const
                ).map(([key, label, err]) => (
                  <div key={key}>
                    <label className={labelClass} htmlFor={`hmt-${key}`}>
                      {label}
                    </label>
                    <FieldShell error={err}>
                      <input
                        id={`hmt-${key}`}
                        className={inputClass}
                        inputMode="decimal"
                        value={input[key]}
                        onChange={(e) => set({ [key]: e.target.value })}
                      />
                    </FieldShell>
                    {err ? (
                      <p className="mt-1 text-xs text-rose-600">{err}</p>
                    ) : null}
                  </div>
                ))}
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Discount</label>
                  <select
                    className={selectClass}
                    value={input.rentalDiscountType}
                    onChange={(e) =>
                      set({
                        rentalDiscountType: e.target.value as DiscountType,
                      })
                    }
                  >
                    <option value="none">None</option>
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed</option>
                  </select>
                </div>
                {input.rentalDiscountType !== 'none' ? (
                  <div>
                    <label className={labelClass}>Discount value</label>
                    <FieldShell error={errors.rentalDiscountValue}>
                      <input
                        className={inputClass}
                        inputMode="decimal"
                        value={input.rentalDiscountValue}
                        onChange={(e) =>
                          set({ rentalDiscountValue: e.target.value })
                        }
                      />
                    </FieldShell>
                  </div>
                ) : null}
              </div>
              <div>
                <label className={labelClass}>Tax %</label>
                <FieldShell error={errors.rentalTaxPercent}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.rentalTaxPercent}
                    onChange={(e) =>
                      set({ rentalTaxPercent: e.target.value })
                    }
                  />
                </FieldShell>
              </div>
            </>
          ) : null}
        </div>
      </details>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Optional venue footprint
        </summary>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showVenue}
              onChange={(e) => set({ showVenue: e.target.checked })}
            />
            Estimate allocated footprint (not a safety check)
          </label>
          {input.showVenue ? (
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Clearance around table</label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <FieldShell error={errors.clearance}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.clearance}
                      onChange={(e) => set({ clearance: e.target.value })}
                    />
                  </FieldShell>
                  <select
                    className={`${selectClass} w-[4.5rem]`}
                    value={input.clearanceUnit}
                    onChange={(e) =>
                      set({ clearanceUnit: e.target.value as LengthUnit })
                    }
                  >
                    {(Object.keys(UNIT_LABELS) as LengthUnit[]).map((u) => (
                      <option key={u} value={u}>
                        {UNIT_LABELS[u]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Venue floor area</label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <FieldShell error={errors.venueArea}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.venueArea}
                      onChange={(e) => set({ venueArea: e.target.value })}
                    />
                  </FieldShell>
                  <select
                    className={`${selectClass} w-[5rem]`}
                    value={input.venueAreaUnit}
                    onChange={(e) =>
                      set({
                        venueAreaUnit: e.target.value as 'sqm' | 'sqft',
                      })
                    }
                  >
                    <option value="sqm">m²</option>
                    <option value="sqft">ft²</option>
                  </select>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </details>
    </div>
  );
}
