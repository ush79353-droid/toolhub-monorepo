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
import { PercentageDiscountForm } from './PercentageDiscountForm';
import {
  createDefaultInput,
  type PercentageDiscountFieldErrors,
  type PercentageDiscountInput,
  type PercentageDiscountResult,
} from './types';
import { validatePercentageDiscountInput } from './validation';

const FX_NOTE =
  'Price before, price after, and you save each have their own currency. Discount math runs in the price-before currency; results convert for display. The discount percent is never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: PercentageDiscountInput,
  b: PercentageDiscountInput
): boolean {
  return (
    a.priceBefore === b.priceBefore &&
    a.priceBeforeCurrency === b.priceBeforeCurrency &&
    a.discountPercent === b.discountPercent &&
    a.priceAfterCurrency === b.priceAfterCurrency &&
    a.youSaveCurrency === b.youSaveCurrency
  );
}

export function PercentageDiscountCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PercentageDiscountInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PercentageDiscountInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<PercentageDiscountFieldErrors>({});
  const [result, setResult] =
    React.useState<PercentageDiscountResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: PercentageDiscountInput) => {
    const validation = validatePercentageDiscountInput(next, rates);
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

  const handlePriceBeforeCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.priceBeforeCurrency) return;
    const converted = convertFieldAmount(
      input.priceBefore,
      input.priceBeforeCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      priceBeforeCurrency: next,
      priceBefore: converted.text,
    });
  };

  const handlePriceAfterCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.priceAfterCurrency) return;
    if (!canConvertPair(input.priceBeforeCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, priceAfterCurrency: next });
  };

  const handleYouSaveCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.youSaveCurrency) return;
    if (!canConvertPair(input.priceBeforeCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, youSaveCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validatePercentageDiscountInput(fresh, rates);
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
  const beforeSymbol = getCurrencySymbol(input.priceBeforeCurrency);
  const afterSymbol = getCurrencySymbol(
    result?.priceAfterCurrency ?? input.priceAfterCurrency
  );
  const saveSymbol = getCurrencySymbol(
    result?.youSaveCurrency ?? input.youSaveCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Price before discount: ${beforeSymbol}${input.priceBefore} ${input.priceBeforeCurrency}`,
        `Discount: ${input.discountPercent}%`,
        `Price after discount: ${afterSymbol}${result.formattedPriceAfter} ${result.priceAfterCurrency}`,
        `You save: ${saveSymbol}${result.formattedYouSave} ${result.youSaveCurrency}`,
        `Formulas: Discount = Price × Rate / 100; After = Price − Discount; Save = Discount`,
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
        <PercentageDiscountForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onPriceBeforeCurrencyChange={handlePriceBeforeCurrencyChange}
          onPriceAfterCurrencyChange={handlePriceAfterCurrencyChange}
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
