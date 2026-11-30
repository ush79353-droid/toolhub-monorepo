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
import { TripleDiscountForm } from './TripleDiscountForm';
import {
  createDefaultInput,
  type TripleDiscountFieldErrors,
  type TripleDiscountInput,
  type TripleDiscountResult,
} from './types';
import { validateTripleDiscountInput } from './validation';

const FX_NOTE =
  'Original price, final price, and price difference each have their own currency. Discount math runs in the original-price currency; results convert for display. The three discount percents and effective discount % are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: TripleDiscountInput, b: TripleDiscountInput): boolean {
  return (
    a.originalPrice === b.originalPrice &&
    a.originalPriceCurrency === b.originalPriceCurrency &&
    a.firstDiscountPercent === b.firstDiscountPercent &&
    a.secondDiscountPercent === b.secondDiscountPercent &&
    a.thirdDiscountPercent === b.thirdDiscountPercent &&
    a.finalPriceCurrency === b.finalPriceCurrency &&
    a.priceDifferenceCurrency === b.priceDifferenceCurrency &&
    a.effectiveOpen === b.effectiveOpen
  );
}

export function TripleDiscountCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<TripleDiscountInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<TripleDiscountInput>(() => defaults);
  const [errors, setErrors] = React.useState<TripleDiscountFieldErrors>({});
  const [result, setResult] = React.useState<TripleDiscountResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: TripleDiscountInput) => {
    const validation = validateTripleDiscountInput(next, rates);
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

  const handleOriginalPriceCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.originalPriceCurrency) return;
    const converted = convertFieldAmount(
      input.originalPrice,
      input.originalPriceCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      originalPriceCurrency: next,
      originalPrice: converted.text,
    });
  };

  const handleFinalPriceCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.finalPriceCurrency) return;
    if (!canConvertPair(input.originalPriceCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, finalPriceCurrency: next });
  };

  const handlePriceDifferenceCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.priceDifferenceCurrency) return;
    if (!canConvertPair(input.originalPriceCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, priceDifferenceCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateTripleDiscountInput(fresh, rates);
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
  const priceSymbol = getCurrencySymbol(input.originalPriceCurrency);
  const finalSymbol = getCurrencySymbol(
    result?.finalPriceCurrency ?? input.finalPriceCurrency
  );
  const diffSymbol = getCurrencySymbol(
    result?.priceDifferenceCurrency ?? input.priceDifferenceCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Original price: ${priceSymbol}${input.originalPrice} ${input.originalPriceCurrency}`,
        `1st discount: ${input.firstDiscountPercent}%`,
        `2nd discount: ${input.secondDiscountPercent}%`,
        `3rd discount: ${input.thirdDiscountPercent}%`,
        `Final price: ${finalSymbol}${result.formattedFinalPrice} ${result.finalPriceCurrency}`,
        `Price difference: ${diffSymbol}${result.formattedPriceDifference} ${result.priceDifferenceCurrency}`,
        `Effective discount: ${result.formattedEffectiveDiscountPercent}%`,
        `Formulas: Final = P×(1−D1/100)×(1−D2/100)×(1−D3/100); Diff = P−Final; Effective = [1−∏(1−Di/100)]×100`,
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
        <TripleDiscountForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onOriginalPriceCurrencyChange={handleOriginalPriceCurrencyChange}
          onFinalPriceCurrencyChange={handleFinalPriceCurrencyChange}
          onPriceDifferenceCurrencyChange={handlePriceDifferenceCurrencyChange}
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
