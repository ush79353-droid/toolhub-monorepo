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
import { DiscountForm } from './DiscountForm';
import {
  createDefaultInput,
  type DiscountFieldErrors,
  type DiscountInput,
  type DiscountResult,
} from './types';
import { validateDiscountInput } from './validation';

const FX_NOTE =
  'Original price, you pay, and you\'re saving each have their own currency. Discount math runs in the original-price currency; results convert for display. The discount percent and tax Yes/No choice are never converted. Tax included is a price label only; no tax rate is applied. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: DiscountInput, b: DiscountInput): boolean {
  return (
    a.discountType === b.discountType &&
    a.originalPrice === b.originalPrice &&
    a.originalPriceCurrency === b.originalPriceCurrency &&
    a.discountPercent === b.discountPercent &&
    a.taxIncluded === b.taxIncluded &&
    a.youPayCurrency === b.youPayCurrency &&
    a.youSaveCurrency === b.youSaveCurrency
  );
}

export function DiscountCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DiscountInput>(() => defaults);
  const [input, setInput] = React.useState<DiscountInput>(() => defaults);
  const [errors, setErrors] = React.useState<DiscountFieldErrors>({});
  const [result, setResult] = React.useState<DiscountResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: DiscountInput) => {
    const validation = validateDiscountInput(next, rates);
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

  const handleYouPayCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.youPayCurrency) return;
    if (!canConvertPair(input.originalPriceCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, youPayCurrency: next });
  };

  const handleYouSaveCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.youSaveCurrency) return;
    if (!canConvertPair(input.originalPriceCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, youSaveCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateDiscountInput(fresh, rates);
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
  const paySymbol = getCurrencySymbol(
    result?.youPayCurrency ?? input.youPayCurrency
  );
  const saveSymbol = getCurrencySymbol(
    result?.youSaveCurrency ?? input.youSaveCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Original price: ${priceSymbol}${input.originalPrice} ${input.originalPriceCurrency}`,
        `Discount: ${input.discountPercent}% off`,
        `Tax included?: ${input.taxIncluded === 'yes' ? 'Yes': 'No'} (label only; no tax rate applied)`,
        `You pay: ${paySymbol}${result.formattedYouPay} ${result.youPayCurrency}`,
        `You're saving: ${saveSymbol}${result.formattedYouSave} ${result.youSaveCurrency}`,
        `Formulas: Discount = Price × Rate / 100; Final = Price − Discount; Savings = Discount`,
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
        <DiscountForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onOriginalPriceCurrencyChange={handleOriginalPriceCurrencyChange}
          onYouPayCurrencyChange={handleYouPayCurrencyChange}
          onYouSaveCurrencyChange={handleYouSaveCurrencyChange}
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
