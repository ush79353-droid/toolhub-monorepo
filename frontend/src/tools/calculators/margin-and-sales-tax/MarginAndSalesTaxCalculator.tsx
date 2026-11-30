'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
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
import { MarginAndSalesTaxForm } from './MarginAndSalesTaxForm';
import {
  createDefaultInput,
  type MarginAndSalesTaxFieldErrors,
  type MarginAndSalesTaxInput,
  type MarginAndSalesTaxResult,
} from './types';
import { validateMarginAndSalesTaxInput } from './validation';

const FX_NOTE =
  'Cost, net price, gross price, and profit each have their own currency. Math runs in the cost currency; other money fields convert for display. Markup, margin, and sales-tax percentages are never converted.';

type MoneyField = 'cost' | 'netPrice' | 'grossPrice' | 'profit';

const CURRENCY_KEY: Record<
  MoneyField,
  keyof Pick<
    MarginAndSalesTaxInput,
    'costCurrency' | 'netPriceCurrency' | 'grossPriceCurrency' | 'profitCurrency'
  >
> = {
  cost: 'costCurrency',
  netPrice: 'netPriceCurrency',
  grossPrice: 'grossPriceCurrency',
  profit: 'profitCurrency',
};

function inputsEqual(
  a: MarginAndSalesTaxInput,
  b: MarginAndSalesTaxInput
): boolean {
  return (
    a.cost === b.cost &&
    a.costCurrency === b.costCurrency &&
    a.markupPercent === b.markupPercent &&
    a.netPriceCurrency === b.netPriceCurrency &&
    a.salesTaxPercent === b.salesTaxPercent &&
    a.grossPriceCurrency === b.grossPriceCurrency &&
    a.profitCurrency === b.profitCurrency
  );
}

export function MarginAndSalesTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MarginAndSalesTaxInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MarginAndSalesTaxInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<MarginAndSalesTaxFieldErrors>({});
  const [result, setResult] =
    React.useState<MarginAndSalesTaxResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: MarginAndSalesTaxInput) => {
    const validation = validateMarginAndSalesTaxInput(next, rates);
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

  const handleMoneyCurrencyChange = (
    field: MoneyField,
    next: SupportedCurrency
  ) => {
    const key = CURRENCY_KEY[field];
    const prev = input[key];
    if (prev === next) return;

    if (field === 'cost') {
      const converted = convertFieldAmount(input.cost, prev, next);
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({ ...input, [key]: next, cost: converted.text });
      return;
    }

    if (!canConvertPair(input.costCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [key]: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMarginAndSalesTaxInput(fresh, rates);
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

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Cost: ${getCurrencySymbol(result.costCurrency)}${result.formattedCost} ${result.costCurrency}`,
        `Markup: ${input.markupPercent}%`,
        `Net price: ${getCurrencySymbol(result.netPriceCurrency)}${result.formattedNetPrice} ${result.netPriceCurrency}`,
        result.formattedMarginPercent
          ? `Margin: ${result.formattedMarginPercent}%`
          : 'Margin: undefined (net price is zero)',
        `Sales tax: ${result.formattedSalesTaxPercent}%`,
        `Gross price: ${getCurrencySymbol(result.grossPriceCurrency)}${result.formattedGrossPrice} ${result.grossPriceCurrency}`,
        `Profit: ${getCurrencySymbol(result.profitCurrency)}${result.formattedProfit} ${result.profitCurrency}`,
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
        <MarginAndSalesTaxForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onMoneyCurrencyChange={handleMoneyCurrencyChange}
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
