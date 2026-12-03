'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import {
  DIAPER_SIZE_RANGES,
  type AgeUnit,
  type DiaperFieldErrors,
  type DiaperInput,
  type DiaperResult,
  type DiaperSizeSelection,
  type PeriodUnit,
  type WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: DiaperInput;
  errors: DiaperFieldErrors;
  result: DiaperResult | null;
  onChange: (next: DiaperInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DiaperForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DiaperInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-5">
      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Diaper type and requirements
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Age, period, inventory, weight, and size.
          </p>
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}

        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="diaper-age">
                Baby&apos;s age
              </label>
              <div className="flex gap-2">
                <input
                  id="diaper-age"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.age}
                  onChange={(e) => set({ age: e.target.value })}
                  aria-invalid={Boolean(errors.age)}
                />
                <select
                  className={`${inputClass} max-w-[7.5rem]`}
                  value={input.ageUnit}
                  aria-label="Age unit"
                  onChange={(e) =>
                    set({ ageUnit: e.target.value as AgeUnit })
                  }
                >
                  <option value="months">months</option>
                  <option value="years">years</option>
                </select>
              </div>
              <FieldError message={errors.age} />
            </div>

            <div>
              <label className={labelClass} htmlFor="diaper-period">
                Time period
              </label>
              <div className="flex gap-2">
                <input
                  id="diaper-period"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.period}
                  onChange={(e) => set({ period: e.target.value })}
                  aria-invalid={Boolean(errors.period)}
                />
                <select
                  className={`${inputClass} max-w-[7.5rem]`}
                  value={input.periodUnit}
                  aria-label="Period unit"
                  onChange={(e) =>
                    set({ periodUnit: e.target.value as PeriodUnit })
                  }
                >
                  <option value="days">days</option>
                  <option value="weeks">weeks</option>
                  <option value="months">months</option>
                </select>
              </div>
              <FieldError message={errors.period} />
            </div>

            <div>
              <label className={labelClass} htmlFor="diaper-available">
                Number of diapers
              </label>
              <input
                id="diaper-available"
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={input.availableDiapers}
                placeholder="Available inventory"
                onChange={(e) => set({ availableDiapers: e.target.value })}
                aria-invalid={Boolean(errors.availableDiapers)}
              />
              <FieldError message={errors.availableDiapers} />
            </div>

            <div>
              <label className={labelClass} htmlFor="diaper-weight">
                Baby&apos;s weight
              </label>
              <div className="flex gap-2">
                <input
                  id="diaper-weight"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.babyWeight}
                  onChange={(e) => set({ babyWeight: e.target.value })}
                  aria-invalid={Boolean(errors.babyWeight)}
                />
                <select
                  className={`${inputClass} max-w-[5.5rem]`}
                  value={input.weightUnit}
                  aria-label="Weight unit"
                  onChange={(e) =>
                    set({ weightUnit: e.target.value as WeightUnit })
                  }
                >
                  <option value="kg">kg</option>
                  <option value="lb">lb</option>
                </select>
              </div>
              <FieldError message={errors.babyWeight} />
            </div>

            <div>
              <label className={labelClass} htmlFor="diaper-size">
                Diaper size
              </label>
              <select
                id="diaper-size"
                className={inputClass}
                value={input.diaperSize}
                onChange={(e) =>
                  set({
                    diaperSize: e.target.value as DiaperSizeSelection,
                  })
                }
              >
                <option value="auto">
                  Auto
                  {result
                    ? ` (recommended: ${result.recommendedSizeLabel})`
                    : ''}
                </option>
                {DIAPER_SIZE_RANGES.map((row) => (
                  <option key={row.size} value={row.size}>
                    {row.label}
                  </option>
                ))}
              </select>
              {result?.sizeMismatch ? (
                <p className="mt-1 text-xs text-amber-800" role="status">
                  Selected size differs from the weight-based recommendation (
                  {result.recommendedSizeLabel}). Brand charts vary—use what
                  fits.
                </p>
              ) : null}
              {result?.nearTransition && !result.sizeMismatch ? (
                <p className="mt-1 text-xs text-muted-foreground" role="status">
                  Weight is near a size transition range.
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="diaper-daily">
                Daily diapers (optional override)
              </label>
              <input
                id="diaper-daily"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.dailyUsageOverride}
                placeholder={
                  result
                    ? `Default ~${result.estimatedDailyUsage}/day`
                    : 'Leave blank for age-band estimate'
                }
                onChange={(e) => set({ dailyUsageOverride: e.target.value })}
                aria-invalid={Boolean(errors.dailyUsageOverride)}
              />
              <FieldError message={errors.dailyUsageOverride} />
            </div>

            <div>
              <label className={labelClass} htmlFor="diaper-total">
                Total estimated diapers
              </label>
              <input
                id="diaper-total"
                type="text"
                className={outputClass}
                value={result ? String(result.totalEstimatedDiapers) : ''}
                placeholder="—"
                readOnly
                tabIndex={0}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="diaper-additional">
                Additional diapers required
              </label>
              <input
                id="diaper-additional"
                type="text"
                className={outputClass}
                value={
                  result ? String(result.additionalDiapersRequired) : ''
                }
                placeholder="—"
                readOnly
                tabIndex={0}
              />
            </div>
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Boxes of diapers
          </h3>
        </div>
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="diaper-per-box">
                Number of diapers in a box
              </label>
              <input
                id="diaper-per-box"
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={input.diapersPerBox}
                onChange={(e) => set({ diapersPerBox: e.target.value })}
                aria-invalid={Boolean(errors.diapersPerBox)}
              />
              <FieldError message={errors.diapersPerBox} />
            </div>
            <div>
              <label className={labelClass} htmlFor="diaper-boxes">
                Number of boxes
              </label>
              <input
                id="diaper-boxes"
                type="text"
                className={outputClass}
                value={result ? String(result.boxesRequired) : ''}
                placeholder="—"
                readOnly
                tabIndex={0}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Rounded up from additional diapers ÷ diapers per box.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Total cost of diapers for the period
          </h3>
        </div>
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="diaper-currency">
                Currency
              </label>
              <CurrencySelect
                id="diaper-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) => set({ currency })}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                {CURRENCY_DENOMINATION_NOTE}
              </p>
            </div>
            <div>
              <label className={labelClass} htmlFor="diaper-cost">
                Cost per box
              </label>
              <input
                id="diaper-cost"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.costPerBox}
                onChange={(e) => set({ costPerBox: e.target.value })}
                aria-invalid={Boolean(errors.costPerBox)}
              />
              <FieldError message={errors.costPerBox} />
            </div>
            <div>
              <label className={labelClass} htmlFor="diaper-total-price">
                Total price
              </label>
              <input
                id="diaper-total-price"
                type="text"
                className={outputClass}
                value={result?.formattedTotalCost ?? ''}
                placeholder="—"
                readOnly
                tabIndex={0}
              />
            </div>
          </div>
        </div>
        {result ? (
          <>
            <p className="text-xs text-muted-foreground">{result.modelNote}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
