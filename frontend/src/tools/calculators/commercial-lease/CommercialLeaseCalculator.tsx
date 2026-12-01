'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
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
import { CommercialLeaseForm } from './CommercialLeaseForm';
import {
  createDefaultInput,
  type CommercialLeaseFieldErrors,
  type CommercialLeaseInput,
  type CommercialLeaseResult,
} from './types';
import { validateCommercialLeaseInput } from './validation';

const FX_NOTE =
  'Each money field has its own currency. Mixed currencies are normalized with live rates before calculating; area units, periods, and percentages are never converted.';

function inputsEqual(a: CommercialLeaseInput, b: CommercialLeaseInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CommercialLeaseCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateCommercialLeaseInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<CommercialLeaseInput>(() => defaults);
  const [input, setInput] = React.useState<CommercialLeaseInput>(() => defaults);
  const [errors, setErrors] = React.useState<CommercialLeaseFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<CommercialLeaseResult | null>(() => initial.result);
  const [conversionError, setConversionError] = React.useState<string | null>(null);
  const [shared, setShared] = React.useState(false);

  const canConvertPair = (from: SupportedCurrency, to: SupportedCurrency) => {
    if (from === to) return true;
    return (
      rates.available &&
      isCurrencyRateUsable(rates.rates, from) &&
      isCurrencyRateUsable(rates.rates, to)
    );
  };

  const apply = (next: CommercialLeaseInput) => {
    const validation = validateCommercialLeaseInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const convertFieldAmount = (
    amountText: string,
    from: SupportedCurrency,
    to: SupportedCurrency
  ): string | null => {
    const amount = parseMoneyInput(amountText);
    if (!Number.isFinite(amount)) return amountText === '' ? '' : null;
    if (from === to) return moneyAmountToInputString(amount);
    if (!canConvertPair(from, to)) return null;
    const converted = convertCurrency({
      amount,
      from,
      to,
      rates: rates.rates,
    });
    if (!converted.ok) return null;
    return moneyAmountToInputString(converted.amount);
  };

  const handleMoneyCurrencyChange = (
    field: 'baseCurrency' | 'opexCurrency' | 'totalRateCurrency' | 'rentCurrency' | 'feeCurrency',
    currency: SupportedCurrency
  ) => {
    if (currency === input[field]) return;

    if (field === 'baseCurrency') {
      const convertedText = convertFieldAmount(input.baseRate, input.baseCurrency, currency);
      if (convertedText === null) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      setConversionError(null);
      apply({ ...input, baseCurrency: currency, baseRate: convertedText });
      return;
    }

    if (field === 'opexCurrency') {
      const convertedText = convertFieldAmount(input.opex, input.opexCurrency, currency);
      if (convertedText === null) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      setConversionError(null);
      apply({ ...input, opexCurrency: currency, opex: convertedText });
      return;
    }

    // Result currencies only re-express outputs; require a path from base currency.
    if (!canConvertPair(input.baseCurrency, currency)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    apply({ ...input, [field]: currency });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCommercialLeaseInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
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
    ? [
        `${metadata.title} | Omega Calculators`,
        `Total rental rate: ${getCurrencySymbol(result.totalRateCurrency)}${result.formattedTotalRate} / ${result.totalRateAreaUnit === 'm2' ? 'm²' : 'ft²'} / ${result.totalRatePeriod}`,
        `Rent (${result.rentPeriod}): ${getCurrencySymbol(result.rentCurrency)}${result.formattedRent}`,
        `Agent fee (${result.agentPercent}% × ${result.agentYears} yrs): ${getCurrencySymbol(result.feeCurrency)}${result.formattedFee}`,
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CommercialLeaseForm
          input={input}
          errors={errors}
          result={result}
          conversionError={conversionError}
          ratesWarning={ratesWarning}
          onChange={apply}
          onMoneyCurrencyChange={handleMoneyCurrencyChange}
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
