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
import { StockForm } from './StockForm';
import {
  createDefaultInput,
  type StockFieldErrors,
  type StockInput,
  type StockResult,
} from './types';
import { validateStockInput } from './validation';

const FX_NOTE =
  'Buying and selling prices, commission amounts, net totals, profit, and break-even each have their own currency. Trade math normalizes prices into the buying-price currency; results convert for display. Share count, commission percents, and ROI % are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: StockInput, b: StockInput): boolean {
  return (
    a.numberOfShares === b.numberOfShares &&
    a.buyingPrice === b.buyingPrice &&
    a.buyingPriceCurrency === b.buyingPriceCurrency &&
    a.buyingCommissionPercent === b.buyingCommissionPercent &&
    a.buyingCommissionAmountCurrency === b.buyingCommissionAmountCurrency &&
    a.netBuyingPriceCurrency === b.netBuyingPriceCurrency &&
    a.sellingPrice === b.sellingPrice &&
    a.sellingPriceCurrency === b.sellingPriceCurrency &&
    a.sellingCommissionPercent === b.sellingCommissionPercent &&
    a.sellingCommissionAmountCurrency === b.sellingCommissionAmountCurrency &&
    a.netSellingPriceCurrency === b.netSellingPriceCurrency &&
    a.profitCurrency === b.profitCurrency &&
    a.breakEvenSellingPriceCurrency === b.breakEvenSellingPriceCurrency
  );
}

export function StockCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<StockInput>(() => defaults);
  const [input, setInput] = React.useState<StockInput>(() => defaults);
  const [errors, setErrors] = React.useState<StockFieldErrors>({});
  const [result, setResult] = React.useState<StockResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: StockInput) => {
    const validation = validateStockInput(next, rates);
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

  const handleBuyingPriceCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.buyingPriceCurrency) return;
    const converted = convertFieldAmount(
      input.buyingPrice,
      input.buyingPriceCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      buyingPriceCurrency: next,
      buyingPrice: converted.text,
    });
  };

  const handleSellingPriceCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.sellingPriceCurrency) return;
    const converted = convertFieldAmount(
      input.sellingPrice,
      input.sellingPriceCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      sellingPriceCurrency: next,
      sellingPrice: converted.text,
    });
  };

  const handleDisplayCurrencyChange = (
    key:
      | 'buyingCommissionAmountCurrency'
      | 'netBuyingPriceCurrency'
      | 'sellingCommissionAmountCurrency'
      | 'netSellingPriceCurrency'
      | 'profitCurrency'
      | 'breakEvenSellingPriceCurrency',
    next: SupportedCurrency
  ) => {
    if (next === input[key]) return;
    if (!canConvertPair(input.buyingPriceCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [key]: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateStockInput(fresh, rates);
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
  const buySymbol = getCurrencySymbol(input.buyingPriceCurrency);
  const sellSymbol = getCurrencySymbol(input.sellingPriceCurrency);
  const profitSymbol = getCurrencySymbol(
    result?.profitCurrency ?? input.profitCurrency
  );
  const breakEvenSymbol = getCurrencySymbol(
    result?.breakEvenSellingPriceCurrency ?? input.breakEvenSellingPriceCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Shares: ${input.numberOfShares}`,
        `Buying price/share: ${buySymbol}${input.buyingPrice} ${input.buyingPriceCurrency}`,
        `Buying commission: ${input.buyingCommissionPercent}%`,
        `Net buying cost: ${getCurrencySymbol(result.netBuyingPriceCurrency)}${result.formattedNetBuyingCost} ${result.netBuyingPriceCurrency}`,
        `Selling price/share: ${sellSymbol}${input.sellingPrice} ${input.sellingPriceCurrency}`,
        `Selling commission: ${input.sellingCommissionPercent}%`,
        `Net selling proceeds: ${getCurrencySymbol(result.netSellingPriceCurrency)}${result.formattedNetSellingProceeds} ${result.netSellingPriceCurrency}`,
        `Profit: ${profitSymbol}${result.formattedProfit} ${result.profitCurrency}`,
        `ROI: ${result.formattedRoiPercent}%`,
        `Break-even/share: ${breakEvenSymbol}${result.formattedBreakEvenSellingPrice} ${result.breakEvenSellingPriceCurrency}`,
        `Formulas: Net buy = N×B×(1+b/100); Net sell = N×S×(1−s/100); Profit = Net sell − Net buy; ROI = Profit/Net buy×100; Break-even = Net buy/[N×(1−s/100)]`,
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
        <StockForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onBuyingPriceCurrencyChange={handleBuyingPriceCurrencyChange}
          onBuyingCommissionAmountCurrencyChange={(next) =>
            handleDisplayCurrencyChange('buyingCommissionAmountCurrency', next)
          }
          onNetBuyingPriceCurrencyChange={(next) =>
            handleDisplayCurrencyChange('netBuyingPriceCurrency', next)
          }
          onSellingPriceCurrencyChange={handleSellingPriceCurrencyChange}
          onSellingCommissionAmountCurrencyChange={(next) =>
            handleDisplayCurrencyChange(
              'sellingCommissionAmountCurrency',
              next
            )
          }
          onNetSellingPriceCurrencyChange={(next) =>
            handleDisplayCurrencyChange('netSellingPriceCurrency', next)
          }
          onProfitCurrencyChange={(next) =>
            handleDisplayCurrencyChange('profitCurrency', next)
          }
          onBreakEvenCurrencyChange={(next) =>
            handleDisplayCurrencyChange('breakEvenSellingPriceCurrency', next)
          }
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
