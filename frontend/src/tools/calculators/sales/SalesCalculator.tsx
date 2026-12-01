'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  CURRENCY_CONVERSION_STALE_NOTE,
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
import { shareSalesText } from './calculation';
import { SalesForm } from './SalesForm';
import {
  createDefaultInput,
  inputsEqual,
  type SalesFieldErrors,
  type SalesInput,
  type SalesResult,
} from './types';
import { validateSalesInput } from './validation';

const FX_NOTE =
  'Each money field has its own currency. Math runs in the product-price currency after Phase 2 FX normalization, then outputs convert for display. Quantity and day/week/month/year periods are never FX-converted.';

export function SalesCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initialValidation = validateSalesInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<SalesInput>(() => defaults);
  const [input, setInput] = React.useState<SalesInput>(() => defaults);
  const [errors, setErrors] = React.useState<SalesFieldErrors>(
    () => initialValidation.errors
  );
  const [result, setResult] = React.useState<SalesResult | null>(
    () => (initialValidation.isValid ? initialValidation.result : null)
  );
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: SalesInput) => {
    const validation = validateSalesInput(next, rates);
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

  const handleProductPriceCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.productPriceCurrency) return;
    const converted = convertFieldAmount(
      input.productPrice,
      input.productPriceCurrency,
      currency
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    apply({
      ...input,
      productPriceCurrency: currency,
      productPrice: converted.text,
    });
  };

  const handleDisplayCurrencyChange = (
    key:
      | 'revenueCurrency'
      | 'annualRevenueCurrency'
      | 'netSalesCurrency',
    currency: SupportedCurrency
  ) => {
    if (currency === input[key]) return;
    if (!canConvertPair(input.productPriceCurrency, currency)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    apply({ ...input, [key]: currency });
  };

  const handleDeductionCurrencyChange = (
    amountKey: 'salesReturns' | 'salesAllowances' | 'salesDiscounts',
    currencyKey:
      | 'salesReturnsCurrency'
      | 'salesAllowancesCurrency'
      | 'salesDiscountsCurrency',
    currency: SupportedCurrency
  ) => {
    if (currency === input[currencyKey]) return;
    const converted = convertFieldAmount(
      input[amountKey],
      input[currencyKey],
      currency
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    apply({
      ...input,
      [currencyKey]: currency,
      [amountKey]: converted.text,
    });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateSalesInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    setConversionError(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = !ratesStatus.available
    ? CURRENCY_CONVERSION_UNAVAILABLE_NOTE
    : ratesStatus.isStale
      ? `${FX_NOTE} ${CURRENCY_CONVERSION_STALE_NOTE}`
      : FX_NOTE;
  const ratesWarning = ratesStatus.warning;

  const summary = result
    ? shareSalesText({
        title: metadata.title,
        formattedRevenue: result.formattedRevenue,
        revenueCurrency: result.revenueCurrency,
        revenuePeriod: result.revenuePeriod,
        formattedAnnualRevenue: result.formattedAnnualRevenue,
        annualRevenueCurrency: result.annualRevenueCurrency,
        annualRevenuePeriod: result.annualRevenuePeriod,
        formattedNetSales: result.formattedNetSales,
        netSalesCurrency: result.netSalesCurrency,
        netSalesPeriod: result.netSalesPeriod,
        fxNote: currencyNote,
      })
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
        <SalesForm
          input={input}
          errors={errors}
          result={result}
          conversionError={conversionError}
          ratesWarning={ratesWarning}
          onChange={apply}
          onProductPriceCurrencyChange={handleProductPriceCurrencyChange}
          onRevenueCurrencyChange={(c) =>
            handleDisplayCurrencyChange('revenueCurrency', c)
          }
          onAnnualRevenueCurrencyChange={(c) =>
            handleDisplayCurrencyChange('annualRevenueCurrency', c)
          }
          onReturnsCurrencyChange={(c) =>
            handleDeductionCurrencyChange(
              'salesReturns',
              'salesReturnsCurrency',
              c
            )
          }
          onAllowancesCurrencyChange={(c) =>
            handleDeductionCurrencyChange(
              'salesAllowances',
              'salesAllowancesCurrency',
              c
            )
          }
          onDiscountsCurrencyChange={(c) =>
            handleDeductionCurrencyChange(
              'salesDiscounts',
              'salesDiscountsCurrency',
              c
            )
          }
          onNetSalesCurrencyChange={(c) =>
            handleDisplayCurrencyChange('netSalesCurrency', c)
          }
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
