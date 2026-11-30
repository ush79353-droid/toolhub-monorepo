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
import { CarRefinanceForm } from './CarRefinanceForm';
import {
  createDefaultInput,
  type CarRefinanceFieldErrors,
  type CarRefinanceInput,
  type CarRefinanceResult,
} from './types';
import { validateCarRefinanceInput } from './validation';

const FX_NOTE =
  'Balance, current monthly payment, cash in/out, and fees each have their own currency. Math runs in the balance currency after Phase 2 FX conversion. Interest rates, loan terms, and dates are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: CarRefinanceInput, b: CarRefinanceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CarRefinanceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CarRefinanceInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CarRefinanceInput>(() => defaults);
  const [errors, setErrors] = React.useState<CarRefinanceFieldErrors>({});
  const [result, setResult] = React.useState<CarRefinanceResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  React.useEffect(() => {
    const validation = validateCarRefinanceInput(defaults, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    // Initial compute with defaults only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: CarRefinanceInput) => {
    const validation = validateCarRefinanceInput(next, rates);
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

  const handleBalanceCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.balanceCurrency) return;
    const converted = convertFieldAmount(
      input.balance,
      input.balanceCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      balanceCurrency: next,
      balance: converted.text,
    });
  };

  const handleCurrentPaymentCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currentMonthlyPaymentCurrency) return;
    const converted = convertFieldAmount(
      input.currentMonthlyPayment,
      input.currentMonthlyPaymentCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      currentMonthlyPaymentCurrency: next,
      currentMonthlyPayment: converted.text,
    });
  };

  const handleCashCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.cashInOutCurrency) return;
    const converted = convertFieldAmount(
      input.cashInOut,
      input.cashInOutCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      cashInOutCurrency: next,
      cashInOut: converted.text,
    });
  };

  const handleFeesCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.feesAndCostsCurrency) return;
    const converted = convertFieldAmount(
      input.feesAndCosts,
      input.feesAndCostsCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      feesAndCostsCurrency: next,
      feesAndCosts: converted.text,
    });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCarRefinanceInput(fresh, rates);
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
  const symbol = getCurrencySymbol(result?.currency ?? input.balanceCurrency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Balance: ${getCurrencySymbol(input.balanceCurrency)}${input.balance} ${input.balanceCurrency}`,
        `Current rate: ${input.currentInterestRatePercent}%`,
        `New rate: ${input.newInterestRatePercent}% · term ${input.newLoanTerm} ${input.newLoanTermUnit}`,
        `Current payment: ${symbol}${result.current.formattedMonthlyPayment}`,
        `New payment: ${symbol}${result.neu.formattedMonthlyPayment}`,
        `Current total interest: ${symbol}${result.current.formattedTotalInterest}`,
        `New total interest: ${symbol}${result.neu.formattedTotalInterest}`,
        result.explanation,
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
        <CarRefinanceForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onBalanceCurrencyChange={handleBalanceCurrencyChange}
          onCurrentPaymentCurrencyChange={handleCurrentPaymentCurrencyChange}
          onCashCurrencyChange={handleCashCurrencyChange}
          onFeesCurrencyChange={handleFeesCurrencyChange}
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
