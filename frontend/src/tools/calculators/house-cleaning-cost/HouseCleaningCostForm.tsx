'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  AREA_UNIT_LABELS,
  FREQUENCY_LABELS,
  MAX_EXTRAS,
  MAX_ROOMS,
  MODE_LABELS,
  RATE_TYPE_LABELS,
  SERVICE_TYPE_LABELS,
  createExtra,
  createRoom,
  type AreaUnit,
  type CleaningFrequency,
  type CleaningMode,
  type DiscountType,
  type HouseCleaningFieldErrors,
  type HouseCleaningInput,
  type HouseCleaningResult,
  type RateType,
  type ServiceType,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

const ROOM_PRESETS = [
  'Bedroom',
  'Bathroom',
  'Kitchen',
  'Living Room',
  'Dining Room',
  'Hallway',
  'Laundry Room',
  'Home Office',
  'Garage',
  'Basement',
  'Other Room',
] as const;

const EXTRA_PRESETS = [
  'Window Cleaning',
  'Carpet Cleaning',
  'Upholstery Cleaning',
  'Oven Cleaning',
  'Refrigerator Cleaning',
  'Cabinet Cleaning',
  'Wall Cleaning',
  'Ceiling Fan Cleaning',
  'Interior Window Cleaning',
  'Exterior Window Cleaning',
  'Laundry Service',
  'Bed Linen Changes',
  'Balcony Cleaning',
  'Garage Cleaning',
  'Basement Cleaning',
  'Pet Hair Removal',
  'Organizing Service',
  'Sanitization',
  'Other Custom Service',
] as const;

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
  input: HouseCleaningInput;
  errors: HouseCleaningFieldErrors;
  result: HouseCleaningResult | null;
  onChange: (next: HouseCleaningInput) => void;
}

export function HouseCleaningCostForm({
  input,
  errors,
  result: _result,
  onChange,
}: Props) {
  void _result;
  const set = (patch: Partial<HouseCleaningInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div>
        <p className={`${labelClass} mb-2`}>Calculation method</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {(Object.keys(MODE_LABELS) as CleaningMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => set({ mode })}
              className={`h-11 rounded-lg border text-sm font-medium ${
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

      <div>
        <label className={labelClass} htmlFor="hc-currency">
          Currency
          <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
        </label>
        <CurrencySelect
          id="hc-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {CURRENCY_DENOMINATION_NOTE}
        </p>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      {input.mode === 'hourly' ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Hours of work
          </h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="hc-rate">
                Price per hour
              </label>
              <FieldShell error={errors.hourlyRate}>
                <input
                  id="hc-rate"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.hourlyRate}
                  onChange={(e) => set({ hourlyRate: e.target.value })}
                />
              </FieldShell>
              {errors.hourlyRate ? (
                <p className="mt-1 text-xs text-rose-600">{errors.hourlyRate}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="hc-hours">
                Working hours
              </label>
              <FieldShell error={errors.hours}>
                <input
                  id="hc-hours"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.hours}
                  onChange={(e) => set({ hours: e.target.value })}
                />
              </FieldShell>
              {errors.hours ? (
                <p className="mt-1 text-xs text-rose-600">{errors.hours}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="hc-cleaners">
                Number of cleaners
              </label>
              <FieldShell error={errors.cleaners}>
                <input
                  id="hc-cleaners"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.cleaners}
                  onChange={(e) => set({ cleaners: e.target.value })}
                />
              </FieldShell>
              {errors.cleaners ? (
                <p className="mt-1 text-xs text-rose-600">{errors.cleaners}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="hc-rate-type">
                Rate type
              </label>
              <select
                id="hc-rate-type"
                className={selectClass}
                value={input.rateType}
                onChange={(e) =>
                  set({ rateType: e.target.value as RateType })
                }
              >
                {(Object.keys(RATE_TYPE_LABELS) as RateType[]).map((k) => (
                  <option key={k} value={k}>
                    {RATE_TYPE_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>
      ) : null}

      {input.mode === 'area' ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Square footage / area
          </h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="hc-area">
                Property area
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell error={errors.area}>
                  <input
                    id="hc-area"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.area}
                    onChange={(e) => set({ area: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[6rem]`}
                  value={input.areaUnit}
                  onChange={(e) =>
                    set({ areaUnit: e.target.value as AreaUnit })
                  }
                  aria-label="Area unit"
                >
                  {(Object.keys(AREA_UNIT_LABELS) as AreaUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {AREA_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.area ? (
                <p className="mt-1 text-xs text-rose-600">{errors.area}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="hc-area-rate">
                Price per unit area
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell error={errors.areaRate}>
                  <input
                    id="hc-area-rate"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.areaRate}
                    onChange={(e) => set({ areaRate: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[6rem]`}
                  value={input.areaRateUnit}
                  onChange={(e) =>
                    set({ areaRateUnit: e.target.value as AreaUnit })
                  }
                  aria-label="Rate area unit"
                >
                  {(Object.keys(AREA_UNIT_LABELS) as AreaUnit[]).map((u) => (
                    <option key={u} value={u}>
                      /{AREA_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.areaRate ? (
                <p className="mt-1 text-xs text-rose-600">{errors.areaRate}</p>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {input.mode === 'rooms' ? (
        <section className={sectionClass}>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-accent">Rooms</h3>
            <button
              type="button"
              disabled={input.rooms.length >= MAX_ROOMS}
              onClick={() =>
                set({
                  rooms: [
                    ...input.rooms,
                    createRoom({ name: 'Other Room', quantity: '1', pricePerRoom: '' }),
                  ],
                })
              }
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-accent disabled:opacity-50"
            >
              Add room
            </button>
          </div>
          <div className="mt-3 space-y-3">
            {input.rooms.map((room, idx) => {
              const re = errors.rooms?.[room.id];
              return (
                <div
                  key={room.id}
                  className="rounded-lg border border-border bg-white p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-muted-foreground">
                      Room {idx + 1}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        set({
                          rooms: input.rooms.filter((r) => r.id !== room.id),
                        })
                      }
                      className="text-xs text-rose-600"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    <div>
                      <label className={labelClass} htmlFor={`hc-room-name-${room.id}`}>
                        Name
                      </label>
                      <select
                        id={`hc-room-name-${room.id}`}
                        className={selectClass}
                        value={
                          ROOM_PRESETS.includes(
                            room.name as (typeof ROOM_PRESETS)[number]
                          )
                            ? room.name
                            : 'Other Room'
                        }
                        onChange={(e) =>
                          set({
                            rooms: input.rooms.map((r) =>
                              r.id === room.id
                                ? { ...r, name: e.target.value }
                                : r
                            ),
                          })
                        }
                      >
                        {ROOM_PRESETS.map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                      {re?.name ? (
                        <p className="mt-1 text-xs text-rose-600">{re.name}</p>
                      ) : null}
                    </div>
                    <div>
                      <label className={labelClass} htmlFor={`hc-room-qty-${room.id}`}>
                        Quantity
                      </label>
                      <FieldShell error={re?.quantity}>
                        <input
                          id={`hc-room-qty-${room.id}`}
                          className={inputClass}
                          inputMode="numeric"
                          value={room.quantity}
                          onChange={(e) =>
                            set({
                              rooms: input.rooms.map((r) =>
                                r.id === room.id
                                  ? { ...r, quantity: e.target.value }
                                  : r
                              ),
                            })
                          }
                        />
                      </FieldShell>
                      {re?.quantity ? (
                        <p className="mt-1 text-xs text-rose-600">
                          {re.quantity}
                        </p>
                      ) : null}
                    </div>
                    <div>
                      <label
                        className={labelClass}
                        htmlFor={`hc-room-price-${room.id}`}
                      >
                        Price / room
                      </label>
                      <FieldShell error={re?.pricePerRoom}>
                        <input
                          id={`hc-room-price-${room.id}`}
                          className={inputClass}
                          inputMode="decimal"
                          value={room.pricePerRoom}
                          onChange={(e) =>
                            set({
                              rooms: input.rooms.map((r) =>
                                r.id === room.id
                                  ? { ...r, pricePerRoom: e.target.value }
                                  : r
                              ),
                            })
                          }
                        />
                      </FieldShell>
                      {re?.pricePerRoom ? (
                        <p className="mt-1 text-xs text-rose-600">
                          {re.pricePerRoom}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Cleaning service type
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          No automatic price multiplier — add your own surcharge if needed.
        </p>
        <div className="mt-3 space-y-3">
          <select
            className={selectClass}
            value={input.serviceType}
            onChange={(e) =>
              set({ serviceType: e.target.value as ServiceType })
            }
            aria-label="Service type"
          >
            {(Object.keys(SERVICE_TYPE_LABELS) as ServiceType[]).map((k) => (
              <option key={k} value={k}>
                {SERVICE_TYPE_LABELS[k]}
              </option>
            ))}
          </select>
          <div className="grid gap-2 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="hc-surcharge-type">
                Service surcharge
              </label>
              <select
                id="hc-surcharge-type"
                className={selectClass}
                value={input.serviceSurchargeType}
                onChange={(e) =>
                  set({
                    serviceSurchargeType: e.target.value as DiscountType,
                  })
                }
              >
                <option value="none">None</option>
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed amount</option>
              </select>
            </div>
            {input.serviceSurchargeType !== 'none' ? (
              <div>
                <label className={labelClass} htmlFor="hc-surcharge-val">
                  {input.serviceSurchargeType === 'percentage'
                    ? 'Surcharge %'
                    : 'Surcharge amount'}
                </label>
                <FieldShell error={errors.serviceSurchargeValue}>
                  <input
                    id="hc-surcharge-val"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.serviceSurchargeValue}
                    onChange={(e) =>
                      set({ serviceSurchargeValue: e.target.value })
                    }
                  />
                </FieldShell>
                {errors.serviceSurchargeValue ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.serviceSurchargeValue}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Property details (optional)
        </summary>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="hc-beds">
              Bedrooms
            </label>
            <FieldShell>
              <input
                id="hc-beds"
                className={inputClass}
                inputMode="numeric"
                value={input.bedrooms}
                onChange={(e) => set({ bedrooms: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor="hc-baths">
              Bathrooms
            </label>
            <FieldShell>
              <input
                id="hc-baths"
                className={inputClass}
                inputMode="numeric"
                value={input.bathrooms}
                onChange={(e) => set({ bathrooms: e.target.value })}
              />
            </FieldShell>
          </div>
          {input.mode !== 'area' ? (
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="hc-prop-area">
                Floor area (for cost/area metrics)
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <FieldShell>
                  <input
                    id="hc-prop-area"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.area}
                    onChange={(e) => set({ area: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[6rem]`}
                  value={input.areaUnit}
                  onChange={(e) =>
                    set({ areaUnit: e.target.value as AreaUnit })
                  }
                >
                  {(Object.keys(AREA_UNIT_LABELS) as AreaUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {AREA_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : null}
        </div>
      </details>

      <details className={sectionClass} open={input.extras.length > 0}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Additional services
        </summary>
        <div className="mt-3 space-y-3">
          <button
            type="button"
            disabled={input.extras.length >= MAX_EXTRAS}
            onClick={() =>
              set({
                extras: [
                  ...input.extras,
                  createExtra({
                    name: 'Window Cleaning',
                    quantity: '1',
                    unitPrice: '',
                  }),
                ],
              })
            }
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-accent disabled:opacity-50"
          >
            Add service
          </button>
          {input.extras.map((extra, idx) => {
            const ee = errors.extras?.[extra.id];
            return (
              <div
                key={extra.id}
                className="rounded-lg border border-border bg-white p-3"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    Service {idx + 1}
                  </p>
                  <button
                    type="button"
                    className="text-xs text-rose-600"
                    onClick={() =>
                      set({
                        extras: input.extras.filter((e) => e.id !== extra.id),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  <div>
                    <label
                      className={labelClass}
                      htmlFor={`hc-extra-name-${extra.id}`}
                    >
                      Name
                    </label>
                    <select
                      id={`hc-extra-name-${extra.id}`}
                      className={selectClass}
                      value={
                        EXTRA_PRESETS.includes(
                          extra.name as (typeof EXTRA_PRESETS)[number]
                        )
                          ? extra.name
                          : 'Other Custom Service'
                      }
                      onChange={(e) =>
                        set({
                          extras: input.extras.map((x) =>
                            x.id === extra.id
                              ? { ...x, name: e.target.value }
                              : x
                          ),
                        })
                      }
                    >
                      {EXTRA_PRESETS.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                    {ee?.name ? (
                      <p className="mt-1 text-xs text-rose-600">{ee.name}</p>
                    ) : null}
                  </div>
                  <div>
                    <label
                      className={labelClass}
                      htmlFor={`hc-extra-qty-${extra.id}`}
                    >
                      Quantity
                    </label>
                    <FieldShell error={ee?.quantity}>
                      <input
                        id={`hc-extra-qty-${extra.id}`}
                        className={inputClass}
                        inputMode="numeric"
                        value={extra.quantity}
                        onChange={(e) =>
                          set({
                            extras: input.extras.map((x) =>
                              x.id === extra.id
                                ? { ...x, quantity: e.target.value }
                                : x
                            ),
                          })
                        }
                      />
                    </FieldShell>
                    {ee?.quantity ? (
                      <p className="mt-1 text-xs text-rose-600">{ee.quantity}</p>
                    ) : null}
                  </div>
                  <div>
                    <label
                      className={labelClass}
                      htmlFor={`hc-extra-price-${extra.id}`}
                    >
                      Unit price
                    </label>
                    <FieldShell error={ee?.unitPrice}>
                      <input
                        id={`hc-extra-price-${extra.id}`}
                        className={inputClass}
                        inputMode="decimal"
                        value={extra.unitPrice}
                        onChange={(e) =>
                          set({
                            extras: input.extras.map((x) =>
                              x.id === extra.id
                                ? { ...x, unitPrice: e.target.value }
                                : x
                            ),
                          })
                        }
                      />
                    </FieldShell>
                    {ee?.unitPrice ? (
                      <p className="mt-1 text-xs text-rose-600">
                        {ee.unitPrice}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </details>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Supplies, fees &amp; discounts
        </summary>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.suppliesIncluded}
              onChange={(e) => set({ suppliesIncluded: e.target.checked })}
            />
            Cleaning supplies included in service price
          </label>
          {!input.suppliesIncluded ? (
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="hc-materials">
                  Materials cost
                </label>
                <FieldShell error={errors.materialsCost}>
                  <input
                    id="hc-materials"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.materialsCost}
                    onChange={(e) => set({ materialsCost: e.target.value })}
                  />
                </FieldShell>
                {errors.materialsCost ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.materialsCost}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="hc-equip">
                  Equipment cost
                </label>
                <FieldShell error={errors.equipmentCost}>
                  <input
                    id="hc-equip"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.equipmentCost}
                    onChange={(e) => set({ equipmentCost: e.target.value })}
                  />
                </FieldShell>
                {errors.equipmentCost ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.equipmentCost}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="grid gap-2 sm:grid-cols-2">
            {(
              [
                ['travelFee', 'Travel fee', errors.travelFee],
                ['parkingFee', 'Parking fee', errors.parkingFee],
                ['serviceCallFee', 'Service call fee', errors.serviceCallFee],
                ['minimumBooking', 'Minimum booking (floor)', errors.minimumBooking],
                ['otherFees', 'Other fixed fees', errors.otherFees],
              ] as const
            ).map(([key, label, err]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`hc-${key}`}>
                  {label}
                </label>
                <FieldShell error={err}>
                  <input
                    id={`hc-${key}`}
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
              <label className={labelClass} htmlFor="hc-disc-type">
                Discount
              </label>
              <select
                id="hc-disc-type"
                className={selectClass}
                value={input.discountType}
                onChange={(e) =>
                  set({ discountType: e.target.value as DiscountType })
                }
              >
                <option value="none">None</option>
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed amount</option>
              </select>
            </div>
            {input.discountType !== 'none' ? (
              <div>
                <label className={labelClass} htmlFor="hc-disc-val">
                  {input.discountType === 'percentage'
                    ? 'Discount %'
                    : 'Discount amount'}
                </label>
                <FieldShell error={errors.discountValue}>
                  <input
                    id="hc-disc-val"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.discountValue}
                    onChange={(e) => set({ discountValue: e.target.value })}
                  />
                </FieldShell>
                {errors.discountValue ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.discountValue}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>

          <div>
            <label className={labelClass} htmlFor="hc-tax">
              Tax %
            </label>
            <FieldShell error={errors.taxPercent}>
              <input
                id="hc-tax"
                className={inputClass}
                inputMode="decimal"
                value={input.taxPercent}
                onChange={(e) => set({ taxPercent: e.target.value })}
              />
            </FieldShell>
            {errors.taxPercent ? (
              <p className="mt-1 text-xs text-rose-600">{errors.taxPercent}</p>
            ) : null}
          </div>
        </div>
      </details>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Cleaning frequency
        </h3>
        <div className="mt-3 space-y-3">
          <select
            className={selectClass}
            value={input.frequency}
            onChange={(e) =>
              set({ frequency: e.target.value as CleaningFrequency })
            }
            aria-label="Cleaning frequency"
          >
            {(Object.keys(FREQUENCY_LABELS) as CleaningFrequency[]).map(
              (k) => (
                <option key={k} value={k}>
                  {FREQUENCY_LABELS[k]}
                </option>
              )
            )}
          </select>
          {input.frequency === 'custom' ? (
            <div>
              <label className={labelClass} htmlFor="hc-custom-visits">
                Visits per year
              </label>
              <FieldShell error={errors.customVisitsPerYear}>
                <input
                  id="hc-custom-visits"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.customVisitsPerYear}
                  onChange={(e) =>
                    set({ customVisitsPerYear: e.target.value })
                  }
                />
              </FieldShell>
              {errors.customVisitsPerYear ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.customVisitsPerYear}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Budget &amp; quote comparison (optional)
        </summary>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showBudget}
              onChange={(e) => set({ showBudget: e.target.checked })}
            />
            Compare to cleaning budget
          </label>
          {input.showBudget ? (
            <div>
              <label className={labelClass} htmlFor="hc-budget">
                Available budget
              </label>
              <FieldShell error={errors.cleaningBudget}>
                <input
                  id="hc-budget"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.cleaningBudget}
                  onChange={(e) => set({ cleaningBudget: e.target.value })}
                />
              </FieldShell>
              {errors.cleaningBudget ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.cleaningBudget}
                </p>
              ) : null}
            </div>
          ) : null}

          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showCompare}
              onChange={(e) => set({ showCompare: e.target.checked })}
            />
            Compare hourly / area / room quotes
          </label>
          {input.showCompare ? (
            <div className="grid gap-2 sm:grid-cols-3">
              {(
                [
                  ['compareHourly', 'Hourly estimate', errors.compareHourly],
                  ['compareArea', 'Area estimate', errors.compareArea],
                  ['compareRooms', 'Rooms estimate', errors.compareRooms],
                ] as const
              ).map(([key, label, err]) => (
                <div key={key}>
                  <label className={labelClass} htmlFor={`hc-${key}`}>
                    {label}
                  </label>
                  <FieldShell error={err}>
                    <input
                      id={`hc-${key}`}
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
          ) : null}
        </div>
      </details>
    </div>
  );
}
