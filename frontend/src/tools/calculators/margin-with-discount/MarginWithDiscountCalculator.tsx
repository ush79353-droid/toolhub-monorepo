'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
  isCurrencyRateUsable,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import {
  moneyAmountToInputString,
  parseMoneyInput,
} from '@/tools/shared/money-value';
import { MarginWithDiscountForm } from './MarginWithDiscountForm';
import {
  createDefaultInput,
  type MarginWithDiscountFieldErrors,
  type MarginWithDiscountInput,
  type MarginWithDiscountResult,
} from './types';
import { validateMarginWithDiscountInput } from './validation';

const FX_NOTE =
  'Cost, base revenue, price after discount, and profit each have their own currency. Math runs in the cost currency; money results convert for display. Margin, markup, and discount percents are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: MarginWithDiscountInput,
  b: MarginWithDiscountInput
): boolean {
  return (
    a.cost === b.cost &&
    a.costCurrency === b.costCurrency &&
    a.baseMargin === b.baseMargin &&
    a.baseMarkup === b.baseMarkup &&
    a.baseRevenue === b.baseRevenue &&
    a.baseRevenueCurrency === b.baseRevenueCurrency &&
    a.driver === b.driver &&
    a.discountPercent === b.discountPercent &&
    a.priceAfterDiscountCurrency === b.priceAfterDiscountCurrency &&
    a.profitCurrency === b.profitCurrency
  );
}

export function MarginWithDiscountCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MarginWithDiscountInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MarginWithDiscountInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<MarginWithDiscountFieldErrors>({});
  const [result, setResult] = React.useState<MarginWithDiscountResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: MarginWithDiscountInput) => {
    const validation = validateMarginWithDiscountInput(next, rates);
    let merged = next;
    if (validation.synced) {
      const synced = { ...validation.synced };
      // Keep the active driver text as typed (avoid cursor jumps / circular writes).
      if (next.driver === 'margin') delete synced.baseMargin;
      if (next.driver === 'markup') delete synced.baseMarkup;
      if (next.driver === 'revenue') delete synced.baseRevenue;
      merged = { ...next, ...synced };
    }
    setConversionError(null);
    setInput(merged);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const canConvertPair = (from: SupportedCurrency, to: SupportedCurrency) => {
    if (from === to) return true;
    return (
      rates.available &&
      isCurrencyRateUsable(rates.rates, from) &&
      isCurrencyRateUsable(rates.rates, to)
    );
  };

  const convertFieldAmount = (
    raw: string,
    from: SupportedCurrency,
    to: SupportedCurrency
  ): { ok: true; text: string } | { ok: false } => {
    if (from === to) return { ok: true, text: raw };
    const amount = parseMoneyInput(raw);
    if (!Number.isFinite(amount)) return { ok: true, text: raw };
    if (!canConvertPair(from, to)) return { ok: false };
    const converted = convertCurrency({
      amount,
      from,
      to,
      rates: rates.rates,
    });
    if (!converted.ok) return { ok: false };
    return { ok: true, text: moneyAmountToInputString(converted.amount) };
  };

  const handleCostCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.costCurrency) return;
    const converted = convertFieldAmount(
      input.cost,
      input.costCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    if (
      input.baseRevenueCurrency !== next &&
      !canConvertPair(next, input.baseRevenueCurrency)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    if (
      input.priceAfterDiscountCurrency !== next &&
      !canConvertPair(next, input.priceAfterDiscountCurrency)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    if (
      input.profitCurrency !== next &&
      !canConvertPair(next, input.profitCurrency)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      costCurrency: next,
      cost: converted.text,
    });
  };

  const handleBaseRevenueCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.baseRevenueCurrency) return;
    const converted = convertFieldAmount(
      input.baseRevenue,
      input.baseRevenueCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      baseRevenueCurrency: next,
      baseRevenue: converted.text,
    });
  };

  const handlePriceAfterDiscountCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.priceAfterDiscountCurrency) return;
    if (!canConvertPair(input.costCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, priceAfterDiscountCurrency: next });
  };

  const handleProfitCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.profitCurrency) return;
    if (!canConvertPair(input.costCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, profitCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMarginWithDiscountInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setConversionError(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const costSymbol = getCurrencySymbol(input.costCurrency);
  const revenueSymbol = getCurrencySymbol(
    result?.baseRevenueCurrency ?? input.baseRevenueCurrency
  );
  const priceSymbol = getCurrencySymbol(
    result?.priceAfterDiscountCurrency ?? input.priceAfterDiscountCurrency
  );
  const profitSymbol = getCurrencySymbol(
    result?.profitCurrency ?? input.profitCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Cost: ${costSymbol}${input.cost} ${input.costCurrency}`,
        `Base margin: ${result.formattedBaseMargin}%`,
        `Base markup: ${result.formattedBaseMarkup}%`,
        `Base revenue: ${revenueSymbol}${result.formattedBaseRevenue} ${result.baseRevenueCurrency}`,
        `Discount: ${input.discountPercent}%`,
        `Price after discount: ${priceSymbol}${result.formattedPriceAfterDiscount} ${result.priceAfterDiscountCurrency}`,
        `True margin: ${result.formattedTrueMargin}%`,
        `True markup: ${result.formattedTrueMarkup}%`,
        `Profit: ${profitSymbol}${result.formattedProfit} ${result.profitCurrency}`,
        `Formulas: Revenue = Cost/(1−Margin/100) or Cost×(1+Markup/100); Price = Revenue×(1−Discount/100); Profit = Price−Cost; True margin = Profit/Price×100; True markup = Profit/Cost×100`,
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
          <p className="text-xs font-normal text-muted-foreground">
            {currencyNote}
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MarginWithDiscountForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCostCurrencyChange={handleCostCurrencyChange}
          onBaseRevenueCurrencyChange={handleBaseRevenueCurrencyChange}
          onPriceAfterDiscountCurrencyChange={
            handlePriceAfterDiscountCurrencyChange
          }
          onProfitCurrencyChange={handleProfitCurrencyChange}
          conversionError={conversionError}
          ratesWarning={ratesStatus.warning}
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
