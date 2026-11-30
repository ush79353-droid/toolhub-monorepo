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
import { TAX_YEAR_LABEL } from './calculation';
import { AdjustedGrossIncomeForm } from './AdjustedGrossIncomeForm';
import {
  createDefaultInput,
  type AdjustedGrossIncomeFieldErrors,
  type AdjustedGrossIncomeInput,
  type AdjustedGrossIncomeResult,
  type MoneyFieldKey,
  type ResultCurrencyKey,
} from './types';
import { validateAdjustedGrossIncomeInput } from './validation';

const FX_NOTE =
  'Every money field has its own currency. Amounts convert to USD for IRS limit tests, then results convert for display. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: AdjustedGrossIncomeInput,
  b: AdjustedGrossIncomeInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function AdjustedGrossIncomeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState(defaults);
  const [errors, setErrors] = React.useState<AdjustedGrossIncomeFieldErrors>(
    {}
  );
  const [result, setResult] =
    React.useState<AdjustedGrossIncomeResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: AdjustedGrossIncomeInput) => {
    const validation = validateAdjustedGrossIncomeInput(next, rates);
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
    field: MoneyFieldKey,
    next: SupportedCurrency
  ) => {
    const currencyKey = `${field}Currency` as keyof AdjustedGrossIncomeInput;
    const current = input[currencyKey] as SupportedCurrency;
    if (current === next) return;
    const amount = input[field] as string;
    const converted = convertFieldAmount(amount, current, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      [currencyKey]: next,
      [field]: converted.text,
    });
  };

  const handleResultCurrencyChange = (
    key: ResultCurrencyKey,
    next: SupportedCurrency
  ) => {
    if (input[key] === next) return;
    if (!canConvertPair('USD', next) && next !== 'USD') {
      // Still allow if rates can convert from USD; validation will re-check.
      if (!rates.available) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
    }
    apply({ ...input, [key]: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateAdjustedGrossIncomeInput(fresh, rates);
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
        `Tax year: ${TAX_YEAR_LABEL}`,
        `Filing status: ${input.filingStatus}`,
        `Gross income: ${getCurrencySymbol(result.grossIncomeCurrency)}${result.formattedGrossIncome} ${result.grossIncomeCurrency}`,
        `Total adjustments: ${getCurrencySymbol(result.totalAdjustmentsCurrency)}${result.formattedTotalAdjustments} ${result.totalAdjustmentsCurrency}`,
        `AGI: ${getCurrencySymbol(result.agiCurrency)}${result.formattedAgi} ${result.agiCurrency}`,
        `AGI (USD): ${result.agiUsd}`,
        currencyNote,
        ...result.notes,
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
        <AdjustedGrossIncomeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onMoneyCurrencyChange={handleMoneyCurrencyChange}
          onResultCurrencyChange={handleResultCurrencyChange}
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
