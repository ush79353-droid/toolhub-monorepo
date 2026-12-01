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
import { MarginalRevenueForm } from './MarginalRevenueForm';
import {
  createDefaultInput,
  type MarginalRevenueFieldErrors,
  type MarginalRevenueInput,
  type MarginalRevenueResult,
} from './types';
import { validateMarginalRevenueInput } from './validation';

const FX_NOTE =
  'Initial revenue, final revenue, change in total revenue, and marginal revenue each have their own currency. ΔTR math normalizes revenues before subtracting; MR converts for display. Quantities are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: MarginalRevenueInput, b: MarginalRevenueInput): boolean {
  return (
    a.initialRevenue === b.initialRevenue &&
    a.initialRevenueCurrency === b.initialRevenueCurrency &&
    a.finalRevenue === b.finalRevenue &&
    a.finalRevenueCurrency === b.finalRevenueCurrency &&
    a.changeRevenueCurrency === b.changeRevenueCurrency &&
    a.initialQuantity === b.initialQuantity &&
    a.finalQuantity === b.finalQuantity &&
    a.marginalRevenueCurrency === b.marginalRevenueCurrency &&
    a.revenueOpen === b.revenueOpen &&
    a.quantityOpen === b.quantityOpen
  );
}

export function MarginalRevenueCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MarginalRevenueInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MarginalRevenueInput>(() => defaults);
  const [errors, setErrors] = React.useState<MarginalRevenueFieldErrors>({});
  const [result, setResult] = React.useState<MarginalRevenueResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  React.useEffect(() => {
    const validation = validateMarginalRevenueInput(input, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- rates-driven resync
  }, [rates]);

  const apply = (next: MarginalRevenueInput) => {
    const validation = validateMarginalRevenueInput(next, rates);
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

  const handleInitialRevenueCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.initialRevenueCurrency) return;
    const converted = convertFieldAmount(
      input.initialRevenue,
      input.initialRevenueCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      initialRevenueCurrency: next,
      initialRevenue: converted.text,
    });
  };

  const handleFinalRevenueCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.finalRevenueCurrency) return;
    const converted = convertFieldAmount(
      input.finalRevenue,
      input.finalRevenueCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      finalRevenueCurrency: next,
      finalRevenue: converted.text,
    });
  };

  const handleChangeRevenueCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.changeRevenueCurrency) return;
    if (
      !canConvertPair(input.finalRevenueCurrency, next) &&
      !canConvertPair(input.initialRevenueCurrency, next)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, changeRevenueCurrency: next });
  };

  const handleMarginalRevenueCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.marginalRevenueCurrency) return;
    if (
      !canConvertPair(input.finalRevenueCurrency, next) &&
      !canConvertPair(input.initialRevenueCurrency, next)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, marginalRevenueCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMarginalRevenueInput(fresh, rates);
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
  const changeSymbol = getCurrencySymbol(
    result?.changeRevenueCurrency ?? input.changeRevenueCurrency
  );
  const mrSymbol = getCurrencySymbol(
    result?.marginalRevenueCurrency ?? input.marginalRevenueCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `ΔTR: ${changeSymbol}${result.formattedChangeRevenue} ${result.changeRevenueCurrency}`,
        `ΔQ: ${result.formattedChangeQuantity}`,
        result.undefinedMarginalRevenue
          ? 'Marginal revenue: undefined (ΔQ = 0)'
          : `Marginal revenue (ΔTR/ΔQ): ${mrSymbol}${result.formattedMarginalRevenue} ${result.marginalRevenueCurrency} per unit`,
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
        <MarginalRevenueForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onInitialRevenueCurrencyChange={handleInitialRevenueCurrencyChange}
          onFinalRevenueCurrencyChange={handleFinalRevenueCurrencyChange}
          onChangeRevenueCurrencyChange={handleChangeRevenueCurrencyChange}
          onMarginalRevenueCurrencyChange={handleMarginalRevenueCurrencyChange}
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
