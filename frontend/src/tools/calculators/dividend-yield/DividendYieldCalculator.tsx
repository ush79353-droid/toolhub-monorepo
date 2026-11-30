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
import { DividendYieldForm } from './DividendYieldForm';
import {
  createDefaultInput,
  type DividendYieldFieldErrors,
  type DividendYieldInput,
  type DividendYieldResult,
} from './types';
import { validateDividendYieldInput } from './validation';

const FX_NOTE =
  'Dividends per period, annual dividends, and share price each have their own currency. Dividends and share price are normalized into the dividends-per-period currency before the formulas run. Frequency and dividend yield % are never FX-converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: DividendYieldInput, b: DividendYieldInput): boolean {
  return (
    a.dividendsPerPeriod === b.dividendsPerPeriod &&
    a.dividendsPerPeriodCurrency === b.dividendsPerPeriodCurrency &&
    a.frequency === b.frequency &&
    a.annualDividendsCurrency === b.annualDividendsCurrency &&
    a.sharePrice === b.sharePrice &&
    a.sharePriceCurrency === b.sharePriceCurrency &&
    a.annualDividendsOpen === b.annualDividendsOpen &&
    a.dividendYieldOpen === b.dividendYieldOpen
  );
}

export function DividendYieldCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DividendYieldInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<DividendYieldInput>(() => defaults);
  const [errors, setErrors] = React.useState<DividendYieldFieldErrors>({});
  const [result, setResult] = React.useState<DividendYieldResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: DividendYieldInput) => {
    setConversionError(null);
    const validation = validateDividendYieldInput(next, rates);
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

  const handleDividendsPerPeriodCurrencyChange = (next: SupportedCurrency) => {
    const from = input.dividendsPerPeriodCurrency;
    if (next === from) return;

    const amount = parseMoneyInput(input.dividendsPerPeriod);
    const hasAmount = Number.isFinite(amount);

    if (
      (input.sharePriceCurrency !== next &&
        !canConvertPair(input.sharePriceCurrency, next)) ||
      (input.annualDividendsCurrency !== next &&
        !canConvertPair(next, input.annualDividendsCurrency))
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    if (!hasAmount) {
      apply({ ...input, dividendsPerPeriodCurrency: next });
      return;
    }

    const converted = convertFieldAmount(input.dividendsPerPeriod, from, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      dividendsPerPeriodCurrency: next,
      dividendsPerPeriod: converted.text,
    });
  };

  const handleSharePriceCurrencyChange = (next: SupportedCurrency) => {
    const from = input.sharePriceCurrency;
    if (next === from) return;

    const amount = parseMoneyInput(input.sharePrice);
    const hasAmount = Number.isFinite(amount);

    if (
      next !== input.dividendsPerPeriodCurrency &&
      !canConvertPair(next, input.dividendsPerPeriodCurrency)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    if (!hasAmount) {
      apply({ ...input, sharePriceCurrency: next });
      return;
    }

    const converted = convertFieldAmount(input.sharePrice, from, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      sharePriceCurrency: next,
      sharePrice: converted.text,
    });
  };

  const handleAnnualDividendsCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.annualDividendsCurrency) return;
    if (!canConvertPair(input.dividendsPerPeriodCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, annualDividendsCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateDividendYieldInput(fresh, rates);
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
        input.dividendsPerPeriod.trim()
          ? `Dividends per period: ${getCurrencySymbol(input.dividendsPerPeriodCurrency)}${input.dividendsPerPeriod} ${input.dividendsPerPeriodCurrency}`
          : null,
        input.frequency ? `Frequency: ${input.frequency}` : null,
        `Annual dividends: ${getCurrencySymbol(result.annualDividendsCurrency)}${result.formattedAnnualDividends}`,
        input.sharePrice.trim()
          ? `Share price: ${getCurrencySymbol(input.sharePriceCurrency)}${input.sharePrice} ${input.sharePriceCurrency}`
          : null,
        result.formattedDividendYieldPercent !== null
          ? `Dividend yield: ${result.formattedDividendYieldPercent}%`
          : null,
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
        <DividendYieldForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onDividendsPerPeriodCurrencyChange={
            handleDividendsPerPeriodCurrencyChange
          }
          onAnnualDividendsCurrencyChange={handleAnnualDividendsCurrencyChange}
          onSharePriceCurrencyChange={handleSharePriceCurrencyChange}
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
