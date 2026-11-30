'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { calculateWeeklySocksWashed } from './calculation';
import {
  ATTITUDE_LABELS,
  FREQUENCY_LABELS,
  PRECAUTION_LABELS,
  STRATEGY_LABELS,
  type LaundryAttitude,
  type LaundryFrequencyUnit,
  type LostSocksFieldErrors,
  type LostSocksInput,
  type PrecautionLevel,
  type ReplacementStrategy,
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
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? <div className="space-y-3 border-t border-border px-3 py-3">{children}</div> : null}
    </div>
  );
}

interface LostSocksFormProps {
  input: LostSocksInput;
  errors: LostSocksFieldErrors;
  onChange: (next: LostSocksInput) => void;
  sectionOpen: { habits: boolean; money: boolean };
  onSectionToggle: (key: 'habits' | 'money') => void;
}

export function LostSocksForm({
  input,
  errors,
  onChange,
  sectionOpen,
  onSectionToggle,
}: LostSocksFormProps) {
  const set = (patch: Partial<LostSocksInput>) =>
    onChange({ ...input, ...patch });

  const peopleN = Number(input.peopleInHousehold);
  const dayN = Number(input.socksPerPersonPerDay);
  const estimated =
    input.autoEstimateSocks &&
    Number.isFinite(peopleN) &&
    peopleN >= 1 &&
    Number.isFinite(dayN) &&
    dayN > 0
      ? calculateWeeklySocksWashed(peopleN, dayN)
      : null;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omega estimated Sock Loss Index — a lighthearted laundry heuristic, not
        a scientific forecast. Factors are documented assumptions.
      </p>

      <Section
        title="Laundry Habits"
        open={sectionOpen.habits}
        onToggle={() => onSectionToggle('habits')}
      >
        <div>
          <label htmlFor="ls-people" className={labelClass}>
            People in household
            <InfoTooltip
              label="Household size"
              text="Enter the number of people whose laundry is included in your calculations."
            />
          </label>
          <FieldShell error={errors.peopleInHousehold}>
            <input
              id="ls-people"
              className={inputClass}
              inputMode="numeric"
              value={input.peopleInHousehold}
              aria-invalid={Boolean(errors.peopleInHousehold)}
              onChange={(e) => set({ peopleInHousehold: e.target.value })}
            />
          </FieldShell>
          {errors.peopleInHousehold ? (
            <p className="mt-1 text-xs text-rose-600">{errors.peopleInHousehold}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Enter the number of people whose laundry is included.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ls-precautions" className={labelClass}>
            Precautions taken
            <InfoTooltip
              label="Precautions"
              text="Examples: mesh bags, pairing before wash, checking drum and dryer. Higher precautions lower the modeled loss factor."
            />
          </label>
          <select
            id="ls-precautions"
            className={selectClass}
            value={input.precautionLevel}
            onChange={(e) =>
              set({ precautionLevel: e.target.value as PrecautionLevel })
            }
          >
            {(Object.keys(PRECAUTION_LABELS) as PrecautionLevel[]).map((k) => (
              <option key={k} value={k}>
                {PRECAUTION_LABELS[k]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ls-wash-types" className={labelClass}>
            Types of washes
            <InfoTooltip
              label="Wash types"
              text="How many different laundry-load categories do you normally separate? (whites, colors, delicates, etc.)"
            />
          </label>
          <FieldShell error={errors.washTypes}>
            <input
              id="ls-wash-types"
              className={inputClass}
              inputMode="numeric"
              value={input.washTypes}
              aria-invalid={Boolean(errors.washTypes)}
              onChange={(e) => set({ washTypes: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">washes</span>
          </FieldShell>
          {errors.washTypes ? (
            <p className="mt-1 text-xs text-rose-600">{errors.washTypes}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              How many different laundry-load categories do you normally separate?
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ls-washes" className={labelClass}>
            Number of washes
          </label>
          <div className="flex gap-2">
            <FieldShell error={errors.numberOfWashes}>
              <input
                id="ls-washes"
                className={inputClass}
                inputMode="decimal"
                value={input.numberOfWashes}
                aria-invalid={Boolean(errors.numberOfWashes)}
                onChange={(e) => set({ numberOfWashes: e.target.value })}
              />
            </FieldShell>
            <select
              className="h-11 w-[120px] shrink-0 rounded-lg border border-border bg-white px-2 text-sm"
              value={input.washFrequencyUnit}
              aria-label="Wash frequency unit"
              onChange={(e) =>
                set({
                  washFrequencyUnit: e.target.value as LaundryFrequencyUnit,
                })
              }
            >
              {(Object.keys(FREQUENCY_LABELS) as LaundryFrequencyUnit[]).map(
                (u) => (
                  <option key={u} value={u}>
                    {FREQUENCY_LABELS[u]}
                  </option>
                ),
              )}
            </select>
          </div>
          {errors.numberOfWashes ? (
            <p className="mt-1 text-xs text-rose-600">{errors.numberOfWashes}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Annual washes ≈ weekly × 52 or monthly × 12 (estimate).
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ls-attitude" className={labelClass}>
            Attitude towards doing laundry
            <InfoTooltip
              label="Attitude"
              text="A subjective behavioral heuristic in the Omega model — not a scientifically validated predictor."
            />
          </label>
          <select
            id="ls-attitude"
            className={selectClass}
            value={input.laundryAttitude}
            onChange={(e) =>
              set({ laundryAttitude: e.target.value as LaundryAttitude })
            }
          >
            {(Object.keys(ATTITUDE_LABELS) as LaundryAttitude[]).map((k) => (
              <option key={k} value={k}>
                {ATTITUDE_LABELS[k]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ls-socks" className={labelClass}>
            Total socks washed
          </label>
          <label className="mb-2 inline-flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.autoEstimateSocks}
              onChange={(e) => set({ autoEstimateSocks: e.target.checked })}
            />
            Estimate from household size
          </label>
          {input.autoEstimateSocks ? (
            <div className="space-y-2">
              <div>
                <label htmlFor="ls-per-day" className="mb-1 block text-xs text-muted-foreground">
                  Socks worn per person per day
                </label>
                <FieldShell error={errors.socksPerPersonPerDay}>
                  <input
                    id="ls-per-day"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.socksPerPersonPerDay}
                    aria-invalid={Boolean(errors.socksPerPersonPerDay)}
                    onChange={(e) =>
                      set({ socksPerPersonPerDay: e.target.value })
                    }
                  />
                </FieldShell>
                {errors.socksPerPersonPerDay ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.socksPerPersonPerDay}
                  </p>
                ) : null}
              </div>
              <p className="text-xs text-muted-foreground">
                Estimated:{' '}
                <span className="font-semibold text-accent tabular-nums">
                  {estimated != null ? estimated : '—'}
                </span>{' '}
                socks / week (people × socks/day × 7). You can turn off estimation
                to enter a manual total.
              </p>
            </div>
          ) : (
            <div>
              <FieldShell error={errors.socksWashedPerWeek}>
                <input
                  id="ls-socks"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.socksWashedPerWeek}
                  aria-invalid={Boolean(errors.socksWashedPerWeek)}
                  onChange={(e) => set({ socksWashedPerWeek: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">
                  socks / week
                </span>
              </FieldShell>
              {errors.socksWashedPerWeek ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.socksWashedPerWeek}
                </p>
              ) : null}
            </div>
          )}
        </div>
      </Section>

      <Section
        title="Money Lost on Socks"
        open={sectionOpen.money}
        onToggle={() => {
          if (!sectionOpen.money && !input.showMoney) {
            set({ showMoney: true });
          }
          onSectionToggle('money');
        }}
      >
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showMoney}
            onChange={(e) => set({ showMoney: e.target.checked })}
          />
          Include replacement cost estimates
        </label>

        {input.showMoney ? (
          <>
            <div>
              <span className={labelClass}>Currency</span>
              <div className="w-full max-w-[160px]">
                <CurrencySelect
                  id="ls-currency"
                  value={input.currency}
                  onChange={(currency: SupportedCurrency) => set({ currency })}
                  aria-label="Display currency"
                />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Changes the symbol only — enter prices in that currency (no live FX).
              </p>
            </div>

            <div>
              <label htmlFor="ls-pair-price" className={labelClass}>
                Average price of a pair of socks
              </label>
              <FieldShell error={errors.averagePairPrice}>
                <input
                  id="ls-pair-price"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.averagePairPrice}
                  aria-invalid={Boolean(errors.averagePairPrice)}
                  onChange={(e) => set({ averagePairPrice: e.target.value })}
                />
              </FieldShell>
              {errors.averagePairPrice ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.averagePairPrice}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="ls-spp" className={labelClass}>
                Socks per purchased pair
              </label>
              <FieldShell error={errors.socksPerPair}>
                <input
                  id="ls-spp"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.socksPerPair}
                  aria-invalid={Boolean(errors.socksPerPair)}
                  onChange={(e) => set({ socksPerPair: e.target.value })}
                />
              </FieldShell>
              {errors.socksPerPair ? (
                <p className="mt-1 text-xs text-rose-600">{errors.socksPerPair}</p>
              ) : (
                <p className="mt-1 text-xs text-muted-foreground">Usually 2.</p>
              )}
            </div>

            <div>
              <label htmlFor="ls-strategy" className={labelClass}>
                Replacement strategy
              </label>
              <select
                id="ls-strategy"
                className={selectClass}
                value={input.replacementStrategy}
                onChange={(e) =>
                  set({
                    replacementStrategy: e.target.value as ReplacementStrategy,
                  })
                }
              >
                {(Object.keys(STRATEGY_LABELS) as ReplacementStrategy[]).map(
                  (k) => (
                    <option key={k} value={k}>
                      {STRATEGY_LABELS[k]}
                    </option>
                  ),
                )}
              </select>
              <p className="mt-1 text-xs text-muted-foreground">
                Complete-pairs assumes buying a full pair for each lost sock
                (higher spend).
              </p>
            </div>
          </>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enable to estimate weekly, monthly, and annual replacement costs.
          </p>
        )}
      </Section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
