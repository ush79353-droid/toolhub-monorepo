'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import {
  CURRENCY_CONVERSION_STALE_NOTE,
  isCurrencyRateUsable,
} from '@/tools/shared/currency-rates';
import {
  moneyAmountToInputString,
  parseMoneyInput,
} from '@/tools/shared/money-value';
import { RentalCommissionForm } from './RentalCommissionForm';
import {
  createDefaultInput,
  type RentalCommissionFieldErrors,
  type RentalCommissionInput,
  type RentalCommissionResult,
} from './types';
import { validateRentalCommissionInput } from './validation';

const FX_NOTE =
  'Each money field has its own currency. Mixed currencies are normalized with live rates before calculating; percentages are never converted.';

function inputsEqual(a: RentalCommissionInput, b: RentalCommissionInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function RentalCommissionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RentalCommissionInput>(() => defaults);
  const [input, setInput] = React.useState<RentalCommissionInput>(() => defaults);
  const [errors, setErrors] = React.useState<RentalCommissionFieldErrors>({});
  const [result, setResult] = React.useState<RentalCommissionResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(null);
  const [shared, setShared] = React.useState(false);

  const canConvertPair = (from: SupportedCurrency, to: SupportedCurrency) => {
    if (from === to) return true;
    return (
      rates.available &&
      isCurrencyRateUsable(rates.rates, from) &&
      isCurrencyRateUsable(rates.rates, to)
    );
  };

  const apply = (next: RentalCommissionInput) => {
    const validation = validateRentalCommissionInput(next, rates);
    let synced = next;
    if (validation.isValid && validation.result) {
      const r = validation.result;
      // Sync the paired rent field from canonical amounts (full precision strings).
      if (next.rentSource === 'annual' && next.annualRent.trim() !== '') {
        const monthlyInDisplay = convertCurrency({
          amount: r.monthlyRentCanonical,
          from: r.annualCurrency,
          to: next.monthlyCurrency,
          rates: rates.rates,
        });
        if (monthlyInDisplay.ok) {
          synced = {
            ...next,
            monthlyRent: moneyAmountToInputString(monthlyInDisplay.amount),
          };
        }
      } else if (next.rentSource === 'monthly' && next.monthlyRent.trim() !== '') {
        const annualInDisplay = convertCurrency({
          amount: r.annualRentCanonical,
          from: r.annualCurrency,
          to: next.annualCurrency,
          rates: rates.rates,
        });
        if (annualInDisplay.ok) {
          synced = {
            ...next,
            annualRent: moneyAmountToInputString(annualInDisplay.amount),
          };
        }
      }
    }
    setInput(synced);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateRentalCommissionInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setConversionError(null);
    setShared(false);
  };

  const convertFieldAmount = (
    amountText: string,
    from: SupportedCurrency,
    to: SupportedCurrency
  ): string | null => {
    const amount = parseMoneyInput(amountText);
    if (!Number.isFinite(amount)) return amountText === '' ? '' : null;
    if (from === to) return moneyAmountToInputString(amount);
    if (!canConvertPair(from, to)) return null;
    const converted = convertCurrency({
      amount,
      from,
      to,
      rates: rates.rates,
    });
    if (!converted.ok) return null;
    return moneyAmountToInputString(converted.amount);
  };

  const handleAnnualCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.annualCurrency) return;
    const convertedText = convertFieldAmount(
      input.annualRent,
      input.annualCurrency,
      next
    );
    if (convertedText === null) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    apply({
      ...input,
      annualCurrency: next,
      annualRent: convertedText,
      rentSource: 'annual',
    });
  };

  const handleMonthlyCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.monthlyCurrency) return;
    const convertedText = convertFieldAmount(
      input.monthlyRent,
      input.monthlyCurrency,
      next
    );
    if (convertedText === null) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    apply({
      ...input,
      monthlyCurrency: next,
      monthlyRent: convertedText,
      rentSource: 'monthly',
    });
  };

  const handleResultCurrencyChange = (
    field:
      | 'halfMonthCurrency'
      | 'oneMonthCurrency'
      | 'oneHalfMonthCurrency'
      | 'customAmountCurrency',
    next: SupportedCurrency
  ) => {
    if (next === input[field]) return;
    // Result currencies only re-express outputs; require a path from annual currency.
    if (!canConvertPair(input.annualCurrency, next) && !canConvertPair(input.monthlyCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    apply({ ...input, [field]: next });
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = !ratesStatus.available
    ? CURRENCY_CONVERSION_UNAVAILABLE_NOTE
    : ratesStatus.isStale
      ? `${FX_NOTE} ${CURRENCY_CONVERSION_STALE_NOTE}`
      : FX_NOTE;
  const ratesWarning = ratesStatus.warning;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Annual rent: ${getCurrencySymbol(result.annualCurrency)}${result.formattedAnnualRent}`,
        `Monthly rent: ${getCurrencySymbol(result.monthlyCurrency)}${result.formattedMonthlyRent}`,
        `½ month: ${getCurrencySymbol(result.halfMonthCurrency)}${result.formattedHalfMonth}`,
        `1 month: ${getCurrencySymbol(result.oneMonthCurrency)}${result.formattedOneMonth}`,
        `1½ months: ${getCurrencySymbol(result.oneHalfMonthCurrency)}${result.formattedOneHalfMonth}`,
        `Custom ${result.customPercent}%: ${getCurrencySymbol(result.customAmountCurrency)}${result.formattedCustomAmount}`,
        currencyNote,
      ].join('\n')
    : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RentalCommissionForm
          input={input}
          errors={errors}
          result={result}
          conversionError={conversionError}
          ratesWarning={ratesWarning}
          onChange={apply}
          onAnnualCurrencyChange={handleAnnualCurrencyChange}
          onMonthlyCurrencyChange={handleMonthlyCurrencyChange}
          onResultCurrencyChange={handleResultCurrencyChange}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
