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
import { StockSplitForm } from './StockSplitForm';
import {
  createDefaultInput,
  type StockSplitFieldErrors,
  type StockSplitInput,
  type StockSplitResult,
} from './types';
import { validateStockSplitInput } from './validation';

const FX_NOTE =
  'Before and after share prices and portfolio values each have their own currency. Split math runs in the before-price currency; results convert for display. Share counts and the A-for-B ratio are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: StockSplitInput, b: StockSplitInput): boolean {
  return (
    a.sharesBefore === b.sharesBefore &&
    a.sharePriceBefore === b.sharePriceBefore &&
    a.sharePriceBeforeCurrency === b.sharePriceBeforeCurrency &&
    a.ratioA === b.ratioA &&
    a.ratioB === b.ratioB &&
    a.sharePriceAfterCurrency === b.sharePriceAfterCurrency &&
    a.portfolioValueCurrency === b.portfolioValueCurrency
  );
}

export function StockSplitCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<StockSplitInput>(() => defaults);
  const [input, setInput] = React.useState<StockSplitInput>(() => defaults);
  const [errors, setErrors] = React.useState<StockSplitFieldErrors>({});
  const [result, setResult] = React.useState<StockSplitResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: StockSplitInput) => {
    const validation = validateStockSplitInput(next, rates);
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

  const handleSharePriceBeforeCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.sharePriceBeforeCurrency) return;
    const converted = convertFieldAmount(
      input.sharePriceBefore,
      input.sharePriceBeforeCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      sharePriceBeforeCurrency: next,
      sharePriceBefore: converted.text,
    });
  };

  const handleSharePriceAfterCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.sharePriceAfterCurrency) return;
    if (!canConvertPair(input.sharePriceBeforeCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, sharePriceAfterCurrency: next });
  };

  const handlePortfolioValueCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.portfolioValueCurrency) return;
    if (!canConvertPair(input.sharePriceBeforeCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, portfolioValueCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateStockSplitInput(fresh, rates);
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
  const afterSymbol = getCurrencySymbol(
    result?.sharePriceAfterCurrency ?? input.sharePriceAfterCurrency
  );
  const portfolioSymbol = getCurrencySymbol(
    result?.portfolioValueCurrency ?? input.portfolioValueCurrency
  );

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Before: ${input.sharesBefore} shares @ ${getCurrencySymbol(input.sharePriceBeforeCurrency)}${input.sharePriceBefore} ${input.sharePriceBeforeCurrency}`,
        `Ratio: ${input.ratioA}-for-${input.ratioB}${result.isReverseSplit ? ' (reverse)' : result.isForwardSplit ? ' (forward)' : ''}`,
        `After: ${result.formattedSharesAfter} shares @ ${afterSymbol}${result.formattedSharePriceAfter} ${result.sharePriceAfterCurrency}`,
        `Portfolio before: ${portfolioSymbol}${result.formattedPortfolioValueBefore} ${result.portfolioValueCurrency}`,
        `Portfolio after: ${portfolioSymbol}${result.formattedPortfolioValueAfter} ${result.portfolioValueCurrency}`,
        `Formulas: New Shares = Shares × A / B; New Price = Price × B / A`,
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
        <StockSplitForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onSharePriceBeforeCurrencyChange={handleSharePriceBeforeCurrencyChange}
          onSharePriceAfterCurrencyChange={handleSharePriceAfterCurrencyChange}
          onPortfolioValueCurrencyChange={handlePortfolioValueCurrencyChange}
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
