'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  MASK_TYPES,
  type CoronavirusMaskFieldErrors,
  type CoronavirusMaskInput,
  type MaskType,
  type MaskUsageModel,
  type MasksPerDayMode,
  type PlanningUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: CoronavirusMaskInput;
  errors: CoronavirusMaskFieldErrors;
  onChange: (next: CoronavirusMaskInput) => void;
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CoronavirusMaskForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<CoronavirusMaskInput>) =>
    onChange({ ...input, ...patch });

  const applyMaskType = (id: MaskType) => {
    const meta = MASK_TYPES.find((m) => m.id === id);
    set({
      maskType: id,
      usageModel: meta?.defaultModel ?? input.usageModel,
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Plan mask quantities and costs for a period you choose. This is a
        budgeting tool—not medical advice and not a COVID-19 risk estimate.
        Hours-per-mask values are planning assumptions, not certified safe-use
        limits.
      </p>

      <Section
        title="Mask details"
        open={input.detailsOpen}
        onToggle={() => set({ detailsOpen: !input.detailsOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="cm-type">
            Mask type
          </label>
          <select
            id="cm-type"
            className={inputClass}
            value={input.maskType}
            onChange={(e) => applyMaskType(e.target.value as MaskType)}
          >
            {MASK_TYPES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
          <p className={hintClass}>
            {MASK_TYPES.find((m) => m.id === input.maskType)?.note}
          </p>
        </div>

        {input.maskType === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="cm-custom">
              Custom label (optional)
            </label>
            <input
              id="cm-custom"
              className={inputClass}
              value={input.customLabel}
              onChange={(e) => set({ customLabel: e.target.value })}
            />
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="cm-model">
            Mask usage model
          </label>
          <select
            id="cm-model"
            className={inputClass}
            value={input.usageModel}
            onChange={(e) =>
              set({ usageModel: e.target.value as MaskUsageModel })
            }
          >
            <option value="disposable">Disposable (consumption)</option>
            <option value="reusable">Reusable (inventory rotation)</option>
          </select>
          <p className={hintClass}>
            Disposable and reusable modes are not interchangeable protection
            models.
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="cm-day-mode">
            Masks per active day
          </label>
          <select
            id="cm-day-mode"
            className={inputClass}
            value={input.masksPerDayMode}
            onChange={(e) =>
              set({ masksPerDayMode: e.target.value as MasksPerDayMode })
            }
          >
            <option value="direct">Enter masks per day</option>
            <option value="hours">Estimate from wear hours</option>
          </select>
        </div>

        {input.masksPerDayMode === 'direct' ? (
          <div>
            <label className={labelClass} htmlFor="cm-per-day">
              Masks used per active day
            </label>
            <input
              id="cm-per-day"
              className={inputClass}
              inputMode="numeric"
              value={input.masksPerActiveDay}
              onChange={(e) => set({ masksPerActiveDay: e.target.value })}
            />
            <FieldError message={errors.masksPerActiveDay} />
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="cm-wear">
                Wear hours per active day
              </label>
              <input
                id="cm-wear"
                className={inputClass}
                inputMode="decimal"
                value={input.wearHoursPerDay}
                onChange={(e) => set({ wearHoursPerDay: e.target.value })}
              />
              <FieldError message={errors.wearHoursPerDay} />
            </div>
            <div>
              <label className={labelClass} htmlFor="cm-hours-mask">
                Planned hours per mask
              </label>
              <input
                id="cm-hours-mask"
                className={inputClass}
                inputMode="decimal"
                value={input.hoursPerMask}
                onChange={(e) => set({ hoursPerMask: e.target.value })}
              />
              <p className={hintClass}>
                Planning assumption only—not a certified safe duration. Replace
                sooner if damaged, wet, or soiled.
              </p>
              <FieldError message={errors.hoursPerMask} />
            </div>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="cm-days-week">
              Active days per week
            </label>
            <input
              id="cm-days-week"
              className={inputClass}
              inputMode="decimal"
              value={input.activeDaysPerWeek}
              onChange={(e) => set({ activeDaysPerWeek: e.target.value })}
            />
            <p className={hintClass}>0–7 (e.g. 5 for weekdays).</p>
            <FieldError message={errors.activeDaysPerWeek} />
          </div>
          <div>
            <label className={labelClass} htmlFor="cm-unit">
              Planning period unit
            </label>
            <select
              id="cm-unit"
              className={inputClass}
              value={input.planningUnit}
              disabled={input.useDateRange}
              onChange={(e) =>
                set({ planningUnit: e.target.value as PlanningUnit })
              }
            >
              <option value="days">Days</option>
              <option value="weeks">Weeks</option>
              <option value="months">Months (avg ≈ 30.44 d)</option>
              <option value="years">Years (365.2425 d)</option>
            </select>
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.useDateRange}
            onChange={(e) => set({ useDateRange: e.target.checked })}
          />
          Use start/end dates instead of period length
        </label>

        {input.useDateRange ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="cm-start">
                Start date
              </label>
              <input
                id="cm-start"
                type="date"
                className={inputClass}
                value={input.startDate}
                onChange={(e) => set({ startDate: e.target.value })}
              />
              <FieldError message={errors.startDate} />
            </div>
            <div>
              <label className={labelClass} htmlFor="cm-end">
                End date
              </label>
              <input
                id="cm-end"
                type="date"
                className={inputClass}
                value={input.endDate}
                onChange={(e) => set({ endDate: e.target.value })}
              />
              <FieldError message={errors.endDate} />
            </div>
            <FieldError message={errors.dates} />
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="cm-period">
              Planning period length
            </label>
            <input
              id="cm-period"
              className={inputClass}
              inputMode="decimal"
              value={input.planningAmount}
              onChange={(e) => set({ planningAmount: e.target.value })}
            />
            <FieldError message={errors.planningAmount} />
          </div>
        )}
      </Section>

      <Section
        title="Mask cost & inventory"
        open={input.costOpen}
        onToggle={() => set({ costOpen: !input.costOpen })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="cm-price">
              Price per mask
            </label>
            <input
              id="cm-price"
              className={inputClass}
              inputMode="decimal"
              value={input.pricePerMask}
              onChange={(e) => set({ pricePerMask: e.target.value })}
            />
            <FieldError message={errors.pricePerMask} />
          </div>
          <div>
            <label className={labelClass} htmlFor="cm-currency">
              Currency
            </label>
            <CurrencySelect
              id="cm-currency"
              value={input.currency}
              onChange={(currency: SupportedCurrency) => set({ currency })}
            />
            <p className={hintClass}>Labels amounts only—does not convert FX.</p>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="cm-inv">
            Masks already available
          </label>
          <input
            id="cm-inv"
            className={inputClass}
            inputMode="numeric"
            value={input.existingInventory}
            onChange={(e) => set({ existingInventory: e.target.value })}
          />
          <FieldError message={errors.existingInventory} />
        </div>
      </Section>

      {input.usageModel === 'disposable' ? (
        <Section
          title="Bulk / box purchase (optional)"
          open={input.bulkOpen}
          onToggle={() => set({ bulkOpen: !input.bulkOpen })}
        >
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.bulkEnabled}
              onChange={(e) => set({ bulkEnabled: e.target.checked })}
            />
            Plan purchases by box
          </label>
          {input.bulkEnabled ? (
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className={labelClass} htmlFor="cm-box-size">
                  Masks per box
                </label>
                <input
                  id="cm-box-size"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.masksPerBox}
                  onChange={(e) => set({ masksPerBox: e.target.value })}
                />
                <FieldError message={errors.masksPerBox} />
              </div>
              <div>
                <label className={labelClass} htmlFor="cm-box-price">
                  Price per box
                </label>
                <input
                  id="cm-box-price"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.pricePerBox}
                  onChange={(e) => set({ pricePerBox: e.target.value })}
                />
                <FieldError message={errors.pricePerBox} />
              </div>
              <div>
                <label className={labelClass} htmlFor="cm-box-inv">
                  Unopened boxes on hand
                </label>
                <input
                  id="cm-box-inv"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.existingBoxes}
                  onChange={(e) => set({ existingBoxes: e.target.value })}
                />
                <FieldError message={errors.existingBoxes} />
              </div>
            </div>
          ) : null}
        </Section>
      ) : null}

      {input.usageModel === 'reusable' ? (
        <Section
          title="Reusable rotation"
          open={input.reusableOpen}
          onToggle={() => set({ reusableOpen: !input.reusableOpen })}
        >
          <p className={hintClass}>
            Inventory sizing for your cleaning schedule—not a certified maximum
            reuse count. Follow manufacturer care instructions.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="cm-people">
                Number of people
              </label>
              <input
                id="cm-people"
                className={inputClass}
                inputMode="numeric"
                value={input.peopleCount}
                onChange={(e) => set({ peopleCount: e.target.value })}
              />
              <FieldError message={errors.peopleCount} />
            </div>
            <div>
              <label className={labelClass} htmlFor="cm-sim">
                Masks needed simultaneously (per person)
              </label>
              <input
                id="cm-sim"
                className={inputClass}
                inputMode="numeric"
                value={input.simultaneousMasks}
                onChange={(e) => set({ simultaneousMasks: e.target.value })}
              />
              <FieldError message={errors.simultaneousMasks} />
            </div>
            <div>
              <label className={labelClass} htmlFor="cm-clean-int">
                Cleaning interval (days)
              </label>
              <input
                id="cm-clean-int"
                className={inputClass}
                inputMode="decimal"
                value={input.cleaningIntervalDays}
                onChange={(e) => set({ cleaningIntervalDays: e.target.value })}
              />
              <FieldError message={errors.cleaningIntervalDays} />
            </div>
            <div>
              <label className={labelClass} htmlFor="cm-turn">
                Cleaning turnaround (days)
              </label>
              <input
                id="cm-turn"
                className={inputClass}
                inputMode="decimal"
                value={input.cleaningTurnaroundDays}
                onChange={(e) =>
                  set({ cleaningTurnaroundDays: e.target.value })
                }
              />
              <FieldError message={errors.cleaningTurnaroundDays} />
            </div>
            <div>
              <label className={labelClass} htmlFor="cm-spare">
                Spare reserve (per person)
              </label>
              <input
                id="cm-spare"
                className={inputClass}
                inputMode="numeric"
                value={input.spareReserve}
                onChange={(e) => set({ spareReserve: e.target.value })}
              />
              <FieldError message={errors.spareReserve} />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="cm-filters">
                Filter replacements in period (optional)
              </label>
              <input
                id="cm-filters"
                className={inputClass}
                inputMode="numeric"
                value={input.filterReplacementsPeriod}
                onChange={(e) =>
                  set({ filterReplacementsPeriod: e.target.value })
                }
              />
              <FieldError message={errors.filterReplacementsPeriod} />
            </div>
            <div>
              <label className={labelClass} htmlFor="cm-filter-price">
                Price per filter (optional)
              </label>
              <input
                id="cm-filter-price"
                className={inputClass}
                inputMode="decimal"
                value={input.filterPriceEach}
                onChange={(e) => set({ filterPriceEach: e.target.value })}
              />
              <FieldError message={errors.filterPriceEach} />
            </div>
          </div>
        </Section>
      ) : (
        <Section
          title="Household (optional)"
          open={input.householdOpen}
          onToggle={() => set({ householdOpen: !input.householdOpen })}
        >
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.householdEnabled}
              onChange={(e) => set({ householdEnabled: e.target.checked })}
            />
            Multiply disposable need by household size (shared schedule)
          </label>
          {input.householdEnabled ? (
            <div>
              <label className={labelClass} htmlFor="cm-hh">
                Number of people
              </label>
              <input
                id="cm-hh"
                className={inputClass}
                inputMode="numeric"
                value={input.householdPeople}
                onChange={(e) => set({ householdPeople: e.target.value })}
              />
              <FieldError message={errors.householdPeople} />
            </div>
          ) : null}
        </Section>
      )}

      <FieldError message={errors.form} />
    </div>
  );
}
