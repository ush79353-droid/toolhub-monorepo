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
import { StockAverageForm } from './StockAverageForm';
import {
  createDefaultInput,
  type StockAverageFieldErrors,
  type StockAverageInput,
  type StockAverageResult,
} from './types';
import { validateStockAverageInput } from './validation';

const FX_NOTE =
  'Current price, 1st buy price, and 2nd buy price each have independent currencies. Weighted-average math runs in the 1st buy price currency after normalizing the other money fields. Share quantities and return % are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: StockAverageInput, b: StockAverageInput): boolean {
  return (
    a.currentPrice === b.currentPrice &&
    a.currentPriceCurrency === b.currentPriceCurrency &&
    a.firstBuyShares === b.firstBuyShares &&
    a.firstBuyPrice === b.firstBuyPrice &&
    a.firstBuyPriceCurrency === b.firstBuyPriceCurrency &&
    a.secondBuyShares === b.secondBuyShares &&
    a.secondBuyPrice === b.secondBuyPrice &&
    a.secondBuyPriceCurrency === b.secondBuyPriceCurrency &&
    a.purchasesOpen === b.purchasesOpen
  );
}

export function StockAverageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<StockAverageInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<StockAverageInput>(() => defaults);
  const [errors, setErrors] = React.useState<StockAverageFieldErrors>({});
  const [result, setResult] = React.useState<StockAverageResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: StockAverageInput) => {
    const validation = validateStockAverageInput(next, rates);
    setConversionError(null);
    setInput(next);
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

  const handleCurrentPriceCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currentPriceCurrency) return;
    const converted = convertFieldAmount(
      input.currentPrice,
      input.currentPriceCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      currentPriceCurrency: next,
      currentPrice: converted.text,
    });
  };

  const handleFirstBuyPriceCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.firstBuyPriceCurrency) return;
    const converted = convertFieldAmount(
      input.firstBuyPrice,
      input.firstBuyPriceCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      firstBuyPriceCurrency: next,
      firstBuyPrice: converted.text,
    });
  };

  const handleSecondBuyPriceCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.secondBuyPriceCurrency) return;
    const converted = convertFieldAmount(
      input.secondBuyPrice,
      input.secondBuyPriceCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      secondBuyPriceCurrency: next,
      secondBuyPrice: converted.text,
    });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateStockAverageInput(fresh, rates);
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
  const resultSymbol = getCurrencySymbol(
    result?.resultCurrency ?? input.firstBuyPriceCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `1st buy: ${input.firstBuyShares} @ ${input.firstBuyPrice} ${input.firstBuyPriceCurrency}`,
        `2nd buy: ${input.secondBuyShares} @ ${input.secondBuyPrice} ${input.secondBuyPriceCurrency}`,
        input.currentPrice.trim()
          ? `Current: ${input.currentPrice} ${input.currentPriceCurrency}`
          : null,
        `Total shares: ${result.formattedTotalShares}`,
        `Total cost: ${resultSymbol}${result.formattedTotalCost} ${result.resultCurrency}`,
        `Average buy price: ${resultSymbol}${result.formattedAveragePrice} ${result.resultCurrency}`,
        result.formattedMarketValue !== null
          ? `Market value: ${resultSymbol}${result.formattedMarketValue} ${result.resultCurrency}`
          : null,
        result.formattedProfitLoss !== null
          ? `Unrealized P/L: ${resultSymbol}${result.formattedProfitLoss} ${result.resultCurrency}`
          : null,
        result.formattedReturnPercent !== null
          ? `Return: ${result.formattedReturnPercent}%`
          : result.marketValueCanonical !== null &&
              result.totalCostCanonical === 0
            ? 'Return: undefined (zero cost)'
            : null,
        `Formulas: Total Shares=Q1+Q2; Total Cost=Q1×P1+Q2×P2; Avg=Total Cost/Total Shares`,
        currencyNote,
      ]
        .filter(Boolean)
        .join('\n')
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
        <StockAverageForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrentPriceCurrencyChange={handleCurrentPriceCurrencyChange}
          onFirstBuyPriceCurrencyChange={handleFirstBuyPriceCurrencyChange}
          onSecondBuyPriceCurrencyChange={handleSecondBuyPriceCurrencyChange}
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
