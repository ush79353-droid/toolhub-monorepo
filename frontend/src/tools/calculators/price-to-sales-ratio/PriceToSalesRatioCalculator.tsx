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
import { PriceToSalesForm } from './PriceToSalesForm';
import {
  createDefaultInput,
  type PriceToSalesFieldErrors,
  type PriceToSalesInput,
  type PriceToSalesResult,
} from './types';
import { validatePriceToSalesInput } from './validation';

const FX_NOTE =
  'Sales, sales per share, and price per share each have their own currency. Money amounts are normalized into the sales currency before the formulas run. Share counts and the dimensionless P/S ratio are never FX-converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: PriceToSalesInput, b: PriceToSalesInput): boolean {
  return (
    a.sales === b.sales &&
    a.salesCurrency === b.salesCurrency &&
    a.sharesOutstanding === b.sharesOutstanding &&
    a.salesPerShareCurrency === b.salesPerShareCurrency &&
    a.pricePerShare === b.pricePerShare &&
    a.pricePerShareCurrency === b.pricePerShareCurrency &&
    a.revenuePerShareOpen === b.revenuePerShareOpen &&
    a.priceToSalesOpen === b.priceToSalesOpen
  );
}

export function PriceToSalesRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PriceToSalesInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PriceToSalesInput>(() => defaults);
  const [errors, setErrors] = React.useState<PriceToSalesFieldErrors>({});
  const [result, setResult] = React.useState<PriceToSalesResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PriceToSalesInput) => {
    setConversionError(null);
    const validation = validatePriceToSalesInput(next, rates);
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

  const handleSalesCurrencyChange = (next: SupportedCurrency) => {
    const from = input.salesCurrency;
    if (next === from) return;

    if (
      (input.pricePerShareCurrency !== next &&
        !canConvertPair(input.pricePerShareCurrency, next)) ||
      (input.salesPerShareCurrency !== next &&
        !canConvertPair(next, input.salesPerShareCurrency))
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    const amount = parseMoneyInput(input.sales);
    if (!Number.isFinite(amount)) {
      apply({ ...input, salesCurrency: next });
      return;
    }

    const converted = convertFieldAmount(input.sales, from, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      salesCurrency: next,
      sales: converted.text,
    });
  };

  const handlePricePerShareCurrencyChange = (next: SupportedCurrency) => {
    const from = input.pricePerShareCurrency;
    if (next === from) return;

    if (
      next !== input.salesCurrency &&
      !canConvertPair(next, input.salesCurrency)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    const amount = parseMoneyInput(input.pricePerShare);
    if (!Number.isFinite(amount)) {
      apply({ ...input, pricePerShareCurrency: next });
      return;
    }

    const converted = convertFieldAmount(input.pricePerShare, from, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      pricePerShareCurrency: next,
      pricePerShare: converted.text,
    });
  };

  const handleSalesPerShareCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.salesPerShareCurrency) return;
    if (!canConvertPair(input.salesCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, salesPerShareCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validatePriceToSalesInput(fresh, rates);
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
        input.sales.trim()
          ? `Sales: ${getCurrencySymbol(input.salesCurrency)}${input.sales} ${input.salesCurrency}`
          : null,
        input.sharesOutstanding.trim()
          ? `Shares outstanding: ${input.sharesOutstanding}`
          : null,
        `Sales per share: ${getCurrencySymbol(result.salesPerShareCurrency)}${result.formattedSalesPerShare}`,
        input.pricePerShare.trim()
          ? `Price per share: ${getCurrencySymbol(input.pricePerShareCurrency)}${input.pricePerShare} ${input.pricePerShareCurrency}`
          : null,
        result.ratioUndefined
          ? 'Price to sales: undefined'
          : result.formattedPriceToSalesRatio !== null
            ? `Price to sales: ${result.formattedPriceToSalesRatio}×`
            : null,
        result.negativeRatioNote,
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
        <PriceToSalesForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onSalesCurrencyChange={handleSalesCurrencyChange}
          onSalesPerShareCurrencyChange={handleSalesPerShareCurrencyChange}
          onPricePerShareCurrencyChange={handlePricePerShareCurrencyChange}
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
