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
import { TimeAndAHalfForm } from './TimeAndAHalfForm';
import {
  createDefaultInput,
  type TimeAndAHalfFieldErrors,
  type TimeAndAHalfInput,
  type TimeAndAHalfResult,
} from './types';
import { validateTimeAndAHalfInput } from './validation';

const FX_NOTE =
  'Each money field has its own currency. Math runs in the standard pay rate currency; premium rates and earnings convert for display. Hours and 1.5/2/3 multipliers never convert. Missing rates block conversion; stale rates warn but still convert.';

type MoneyCurrencyKey = keyof Pick<
  TimeAndAHalfInput,
  | 'standardRateCurrency'
  | 'timeAndHalfRateCurrency'
  | 'doubleTimeRateCurrency'
  | 'tripleTimeRateCurrency'
  | 'standardPayCurrency'
  | 'timeAndHalfPayCurrency'
  | 'doubleTimePayCurrency'
  | 'tripleTimePayCurrency'
  | 'totalPayCurrency'
>;

function inputsEqual(a: TimeAndAHalfInput, b: TimeAndAHalfInput): boolean {
  return (
    a.standardRate === b.standardRate &&
    a.standardRateCurrency === b.standardRateCurrency &&
    a.timeAndHalfRateCurrency === b.timeAndHalfRateCurrency &&
    a.doubleTimeRateCurrency === b.doubleTimeRateCurrency &&
    a.tripleTimeRateCurrency === b.tripleTimeRateCurrency &&
    a.standardHours === b.standardHours &&
    a.timeAndHalfHours === b.timeAndHalfHours &&
    a.doubleTimeHours === b.doubleTimeHours &&
    a.tripleTimeHours === b.tripleTimeHours &&
    a.standardPayCurrency === b.standardPayCurrency &&
    a.timeAndHalfPayCurrency === b.timeAndHalfPayCurrency &&
    a.doubleTimePayCurrency === b.doubleTimePayCurrency &&
    a.tripleTimePayCurrency === b.tripleTimePayCurrency &&
    a.totalPayCurrency === b.totalPayCurrency &&
    a.ratesOpen === b.ratesOpen &&
    a.hoursOpen === b.hoursOpen &&
    a.earningsOpen === b.earningsOpen
  );
}

export function TimeAndAHalfCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<TimeAndAHalfInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<TimeAndAHalfInput>(() => defaults);
  const [errors, setErrors] = React.useState<TimeAndAHalfFieldErrors>({});
  const [result, setResult] = React.useState<TimeAndAHalfResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: TimeAndAHalfInput) => {
    const validation = validateTimeAndAHalfInput(next, rates);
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

  const handleMoneyCurrencyChange = (
    key: MoneyCurrencyKey,
    next: SupportedCurrency
  ) => {
    const prev = input[key];
    if (prev === next) return;

    if (key === 'standardRateCurrency') {
      const amount = parseMoneyInput(input.standardRate);
      if (Number.isFinite(amount) && input.standardRate.trim() !== '') {
        if (!canConvertPair(prev, next)) {
          setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
          return;
        }
        const converted = convertCurrency({
          amount,
          from: prev,
          to: next,
          rates: rates.rates,
        });
        if (!converted.ok) {
          setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
          return;
        }
        apply({
          ...input,
          standardRateCurrency: next,
          standardRate: moneyAmountToInputString(converted.amount),
        });
        return;
      }
      apply({ ...input, standardRateCurrency: next });
      return;
    }

    if (!canConvertPair(input.standardRateCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [key]: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateTimeAndAHalfInput(fresh, rates);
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
        `Standard rate: ${getCurrencySymbol(result.standardRateCurrency)}${result.formattedStandardRate} ${result.standardRateCurrency}`,
        `Time-and-a-half rate: ${getCurrencySymbol(result.timeAndHalfRateCurrency)}${result.formattedTimeAndHalfRate}`,
        `Double-time rate: ${getCurrencySymbol(result.doubleTimeRateCurrency)}${result.formattedDoubleTimeRate}`,
        `Triple-time rate: ${getCurrencySymbol(result.tripleTimeRateCurrency)}${result.formattedTripleTimeRate}`,
        `Hours: standard ${input.standardHours || '0'} · 1.5× ${input.timeAndHalfHours || '0'} · 2× ${input.doubleTimeHours || '0'} · 3× ${input.tripleTimeHours || '0'}`,
        `Standard pay: ${getCurrencySymbol(result.standardPayCurrency)}${result.formattedStandardPay}`,
        `Time-and-a-half pay: ${getCurrencySymbol(result.timeAndHalfPayCurrency)}${result.formattedTimeAndHalfPay}`,
        `Double-time pay: ${getCurrencySymbol(result.doubleTimePayCurrency)}${result.formattedDoubleTimePay}`,
        `Triple-time pay: ${getCurrencySymbol(result.tripleTimePayCurrency)}${result.formattedTripleTimePay}`,
        `Total: ${getCurrencySymbol(result.totalPayCurrency)}${result.formattedTotalPay} ${result.totalPayCurrency}`,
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
        <TimeAndAHalfForm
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
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
