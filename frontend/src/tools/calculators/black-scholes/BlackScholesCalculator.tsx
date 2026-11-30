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
import { BlackScholesForm } from './BlackScholesForm';
import {
  createDefaultInput,
  createEmptyInput,
  TIME_UNIT_LABELS,
  type BlackScholesFieldErrors,
  type BlackScholesInput,
  type BlackScholesResult,
} from './types';
import { validateBlackScholesInput } from './validation';

const FX_NOTE =
  'Stock, strike, call, and put each have an independent currency. Pricing runs in the stock currency after converting the strike; call/put convert for display. Yields, volatility, rates, and time units never convert. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: BlackScholesInput, b: BlackScholesInput): boolean {
  return (
    a.stockPrice === b.stockPrice &&
    a.stockCurrency === b.stockCurrency &&
    a.strikePrice === b.strikePrice &&
    a.strikeCurrency === b.strikeCurrency &&
    a.timeToMaturity === b.timeToMaturity &&
    a.timeUnit === b.timeUnit &&
    a.dividendYieldPercent === b.dividendYieldPercent &&
    a.volatilityPercent === b.volatilityPercent &&
    a.riskFreeRatePercent === b.riskFreeRatePercent &&
    a.callCurrency === b.callCurrency &&
    a.putCurrency === b.putCurrency
  );
}

export function BlackScholesCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BlackScholesInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<BlackScholesInput>(() => defaults);
  const [errors, setErrors] = React.useState<BlackScholesFieldErrors>({});
  const [result, setResult] = React.useState<BlackScholesResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: BlackScholesInput) => {
    const validation = validateBlackScholesInput(next, rates);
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
    field: 'stock' | 'strike' | 'call' | 'put',
    next: SupportedCurrency
  ) => {
    if (field === 'stock') {
      const prev = input.stockCurrency;
      if (prev === next) return;
      const converted = convertFieldAmount(input.stockPrice, prev, next);
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({
        ...input,
        stockCurrency: next,
        stockPrice: converted.text,
      });
      return;
    }

    if (field === 'strike') {
      const prev = input.strikeCurrency;
      if (prev === next) return;
      const converted = convertFieldAmount(input.strikePrice, prev, next);
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({
        ...input,
        strikeCurrency: next,
        strikePrice: converted.text,
      });
      return;
    }

    if (field === 'call') {
      if (input.callCurrency === next) return;
      if (!canConvertPair(input.stockCurrency, next)) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({ ...input, callCurrency: next });
      return;
    }

    if (input.putCurrency === next) return;
    if (!canConvertPair(input.stockCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, putCurrency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateBlackScholesInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    setConversionError(null);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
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
        `Stock: ${getCurrencySymbol(result.stockCurrency)}${input.stockPrice} ${result.stockCurrency}`,
        `Strike: ${getCurrencySymbol(result.strikeCurrency)}${input.strikePrice} ${result.strikeCurrency}`,
        `Time: ${input.timeToMaturity} ${TIME_UNIT_LABELS[input.timeUnit]} (${result.timeYears} y)`,
        `Dividend yield: ${input.dividendYieldPercent}%`,
        `Volatility: ${input.volatilityPercent}%`,
        `Risk-free rate: ${input.riskFreeRatePercent}%`,
        `Call: ${result.formattedCall}`,
        `Put: ${result.formattedPut}`,
        result.formulaBreakdown,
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
        <BlackScholesForm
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
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
