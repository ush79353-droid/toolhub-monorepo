'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  BEACH_CATEGORIES,
  EXAMPLE_PRESETS,
  type BeachPriceIndexFieldErrors,
  type BeachPriceIndexInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: BeachPriceIndexInput;
  errors: BeachPriceIndexFieldErrors;
  onChange: (next: BeachPriceIndexInput) => void;
}

export function BeachPriceIndexForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<BeachPriceIndexInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Custom six-item beach-day basket—not an official cost-of-living index.
        Currency labels amounts only (no FX conversion).
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
            onClick={() => onChange({ ...input, ...ex.patch })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Currency</p>
        <CurrencySelect
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
        <p className={hintClass}>
          Enter all prices in this denomination. Mixed-currency baskets are not
          converted.
        </p>
      </div>

      <div className={sectionClass}>
        <p className="mb-3 text-sm font-semibold text-accent">
          Six-item beach basket
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BEACH_CATEGORIES.map(({ key, label }) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`bpi-${key}`}>
                {label}
              </label>
              <input
                id={`bpi-${key}`}
                type="number"
                min={0}
                step="0.01"
                className={inputClass}
                value={input[key]}
                onChange={(e) => set({ [key]: e.target.value })}
                inputMode="decimal"
              />
              {errors[key] ? (
                <p className="mt-1 text-xs text-destructive">{errors[key]}</p>
              ) : null}
            </div>
          ))}
        </div>
        <p className={hintClass}>
          Leave blank until known. Enter 0 if free or unavailable. Blank fields
          yield a labeled partial subtotal.
        </p>
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ compareOpen: !input.compareOpen })}
          aria-expanded={input.compareOpen}
        >
          Compare two destinations
          <span className="text-xs font-normal text-muted-foreground">
            {input.compareOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.compareOpen ? (
          <div className="mt-3 space-y-4">
            <DestBlock
              title="Destination A"
              nameId="dest-a"
              name={input.destAName}
              onName={(destAName) => set({ destAName })}
              prefix="a"
              values={{
                sunscreen: input.aSunscreen,
                water: input.aWater,
                beer: input.aBeer,
                iceCream: input.aIceCream,
                lunch: input.aLunch,
                facilityFee: input.aFacilityFee,
              }}
              errors={errors}
              onChange={(key, value) => {
                const map = {
                  sunscreen: 'aSunscreen',
                  water: 'aWater',
                  beer: 'aBeer',
                  iceCream: 'aIceCream',
                  lunch: 'aLunch',
                  facilityFee: 'aFacilityFee',
                } as const;
                set({ [map[key]]: value });
              }}
            />
            <DestBlock
              title="Destination B"
              nameId="dest-b"
              name={input.destBName}
              onName={(destBName) => set({ destBName })}
              prefix="b"
              values={{
                sunscreen: input.bSunscreen,
                water: input.bWater,
                beer: input.bBeer,
                iceCream: input.bIceCream,
                lunch: input.bLunch,
                facilityFee: input.bFacilityFee,
              }}
              errors={errors}
              onChange={(key, value) => {
                const map = {
                  sunscreen: 'bSunscreen',
                  water: 'bWater',
                  beer: 'bBeer',
                  iceCream: 'bIceCream',
                  lunch: 'bLunch',
                  facilityFee: 'bFacilityFee',
                } as const;
                set({ [map[key]]: value });
              }}
            />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ vacationOpen: !input.vacationOpen })}
          aria-expanded={input.vacationOpen}
        >
          Beach vacation cost estimator
          <span className="text-xs font-normal text-muted-foreground">
            {input.vacationOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.vacationOpen ? (
          <div className="mt-3 space-y-3">
            <p className={hintClass}>
              Separate from the BPI basket. Enter trip quantities for each item
              (shared sunscreen vs per-person lunches, etc.).
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <div>
                <label className={labelClass} htmlFor="bpi-travelers">
                  Travelers
                </label>
                <input
                  id="bpi-travelers"
                  type="number"
                  min={1}
                  step={1}
                  className={inputClass}
                  value={input.travelers}
                  onChange={(e) => set({ travelers: e.target.value })}
                />
                {errors.travelers ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.travelers}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="bpi-days">
                  Beach days
                </label>
                <input
                  id="bpi-days"
                  type="number"
                  min={1}
                  step={1}
                  className={inputClass}
                  value={input.beachDays}
                  onChange={(e) => set({ beachDays: e.target.value })}
                />
                {errors.beachDays ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.beachDays}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="bpi-addl">
                  Extra $/day
                </label>
                <input
                  id="bpi-addl"
                  type="number"
                  min={0}
                  step="0.01"
                  className={inputClass}
                  value={input.additionalDaily}
                  onChange={(e) => set({ additionalDaily: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {(
                [
                  ['qtySunscreen', 'Sunscreen qty'],
                  ['qtyWater', 'Water qty'],
                  ['qtyBeer', 'Beer qty'],
                  ['qtyIceCream', 'Ice cream qty'],
                  ['qtyLunch', 'Lunch qty'],
                  ['qtyFacilityFee', 'Facility fee qty'],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label className={labelClass} htmlFor={`bpi-${key}`}>
                    {label}
                  </label>
                  <input
                    id={`bpi-${key}`}
                    type="number"
                    min={0}
                    step={1}
                    className={inputClass}
                    value={input[key]}
                    onChange={(e) => set({ [key]: e.target.value })}
                  />
                  {errors[key] ? (
                    <p className="mt-1 text-xs text-destructive">
                      {errors[key]}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ budgetOpen: !input.budgetOpen })}
          aria-expanded={input.budgetOpen}
        >
          Beach budget planner
          <span className="text-xs font-normal text-muted-foreground">
            {input.budgetOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.budgetOpen ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="bpi-budget">
              Total vacation budget
            </label>
            <input
              id="bpi-budget"
              type="number"
              min={0}
              step="0.01"
              className={inputClass}
              value={input.totalBudget}
              onChange={(e) => set({ totalBudget: e.target.value })}
            />
            {errors.totalBudget ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.totalBudget}
              </p>
            ) : (
              <p className={hintClass}>
                Compared against vacation estimate when open, otherwise against
                the basket total.
              </p>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function DestBlock({
  title,
  nameId,
  name,
  onName,
  prefix,
  values,
  errors,
  onChange,
}: {
  title: string;
  nameId: string;
  name: string;
  onName: (v: string) => void;
  prefix: 'a' | 'b';
  values: Record<(typeof BEACH_CATEGORIES)[number]['key'], string>;
  errors: BeachPriceIndexFieldErrors;
  onChange: (
    key: (typeof BEACH_CATEGORIES)[number]['key'],
    value: string
  ) => void;
}) {
  return (
    <div className="rounded-lg border border-border bg-white p-3">
      <p className="mb-2 text-sm font-semibold text-accent">{title}</p>
      <label className={labelClass} htmlFor={nameId}>
        Name / location
      </label>
      <input
        id={nameId}
        className={inputClass}
        value={name}
        onChange={(e) => onName(e.target.value)}
      />
      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {BEACH_CATEGORIES.map(({ key, label }) => {
          const errKey = `${prefix}${key[0].toUpperCase()}${key.slice(1)}` as keyof BeachPriceIndexFieldErrors;
          return (
            <div key={key}>
              <label className={labelClass} htmlFor={`${prefix}-${key}`}>
                {label}
              </label>
              <input
                id={`${prefix}-${key}`}
                type="number"
                min={0}
                step="0.01"
                className={inputClass}
                value={values[key]}
                onChange={(e) => onChange(key, e.target.value)}
              />
              {errors[errKey] ? (
                <p className="mt-1 text-xs text-destructive">
                  {String(errors[errKey])}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
