'use client';

import { ChevronDown } from 'lucide-react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  CHILDREN_OPTIONS,
  EXPENSE_CATEGORIES,
  type BabyCostFieldErrors,
  type BabyCostInput,
  type BabyCostResult,
  type ExpenseCategoryId,
} from './types';
import { formatMoney } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-3 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: BabyCostInput;
  errors: BabyCostFieldErrors;
  result: BabyCostResult | null;
  onChange: (next: BabyCostInput) => void;
  onLineCurrencyChange: (
    fieldId: string,
    currency: SupportedCurrency
  ) => void;
  onDisplayCurrencyChange: (currency: SupportedCurrency) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function categoryTotal(
  id: ExpenseCategoryId,
  result: BabyCostResult | null
): number {
  if (!result) return 0;
  switch (id) {
    case 'nursery':
      return result.nurseryTotal;
    case 'feeding':
      return result.feedingTotal;
    case 'bath':
      return result.bathTotal;
    case 'transportation':
      return result.transportationTotal;
    case 'other':
      return result.otherTotal;
  }
}

export function BabyCostForm({
  input,
  errors,
  result,
  onChange,
  onLineCurrencyChange,
  onDisplayCurrencyChange,
}: Props) {
  const set = (patch: Partial<BabyCostInput>) =>
    onChange({ ...input, ...patch });

  const setExpenseAmount = (fieldId: string, amount: string) => {
    onChange({
      ...input,
      expenses: {
        ...input.expenses,
        [fieldId]: { ...input.expenses[fieldId]!, amount },
      },
    });
  };

  const toggleOpen = (id: ExpenseCategoryId) => {
    set({ open: { ...input.open, [id]: !input.open[id] } });
  };

  return (
    <div className="space-y-4">
      <div className={cardClass}>
        <h3 className="text-[15px] font-semibold text-accent">
          Planning questionnaire
        </h3>
        {errors.form ? <FieldError message={errors.form} /> : null}

        <fieldset>
          <legend className={labelClass}>Are you expecting…</legend>
          <div className="flex flex-wrap gap-3">
            {CHILDREN_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="baby-children-count"
                  className="h-4 w-4 accent-primary"
                  checked={input.childrenCount === opt.value}
                  onChange={() => set({ childrenCount: opt.value })}
                />
                {opt.label}
              </label>
            ))}
          </div>
          <p className="mt-1.5 text-[11px] text-muted-foreground">
            Planning context only — does not multiply expense totals.
          </p>
        </fieldset>

        <fieldset className="mt-3">
          <legend className={labelClass}>See the item price range?</legend>
          <div className="flex flex-wrap gap-3">
            {(
              [
                { value: false, label: 'No' },
                { value: true, label: 'Yes' },
              ] as const
            ).map((opt) => (
              <label
                key={String(opt.value)}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="baby-price-range"
                  className="h-4 w-4 accent-primary"
                  checked={input.showPriceRange === opt.value}
                  onChange={() => set({ showPriceRange: opt.value })}
                />
                {opt.label}
              </label>
            ))}
          </div>
          {input.showPriceRange ? (
            <p className="mt-2 rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
              Price ranges vary widely by brand, region, and new vs. used
              condition. Enter the amounts you expect to pay — this calculator
              does not invent market averages.
            </p>
          ) : null}
        </fieldset>

        <div className="mt-3">
          <label className={labelClass} htmlFor="baby-display-currency">
            Display / total currency
          </label>
          <CurrencySelect
            id="baby-display-currency"
            value={input.displayCurrency}
            onChange={onDisplayCurrencyChange}
            showDenominationNote={false}
            aria-label="Display currency for totals"
          />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Line amounts convert into this currency before summing (stored
            exchange rates).
          </p>
        </div>
      </div>

      {EXPENSE_CATEGORIES.map((cat) => {
        const open = input.open[cat.id];
        const sub = categoryTotal(cat.id, result);
        return (
          <div key={cat.id} className={cardClass}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-2 text-left"
              aria-expanded={open}
              onClick={() => toggleOpen(cat.id)}
            >
              <span className="flex items-center gap-2 text-[15px] font-semibold text-accent">
                <span aria-hidden>{cat.icon}</span>
                {cat.title}
              </span>
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="tabular-nums font-medium text-accent">
                  {formatMoney(sub, input.displayCurrency)}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
                  aria-hidden
                />
              </span>
            </button>

            {open ? (
              <div className="space-y-3 border-t border-border pt-3">
                {cat.fields.map((field) => {
                  const line = input.expenses[field.id]!;
                  return (
                    <div key={field.id}>
                      <label
                        className={labelClass}
                        htmlFor={`baby-exp-${field.id}`}
                      >
                        {field.label}
                      </label>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          id={`baby-exp-${field.id}`}
                          type="text"
                          inputMode="decimal"
                          className={inputClass}
                          value={line.amount}
                          onChange={(e) =>
                            setExpenseAmount(field.id, e.target.value)
                          }
                          aria-invalid={Boolean(errors[field.id])}
                        />
                        <CurrencySelect
                          id={`baby-cur-${field.id}`}
                          value={line.currency}
                          onChange={(c) => onLineCurrencyChange(field.id, c)}
                          showDenominationNote={false}
                          aria-label={`Currency for ${field.label}`}
                          className="sm:max-w-[9.5rem]"
                        />
                      </div>
                      <FieldError message={errors[field.id]} />
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
