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
import { BiweeklyPayForm } from './BiweeklyPayForm';
import {
  createDefaultInput,
  type BiweeklyPayFieldErrors,
  type BiweeklyPayInput,
  type BiweeklyPayResult,
  type BiweeklyPaySourceField,
} from './types';
import { validateBiweeklyPayInput } from './validation';

const FX_NOTE =
  'Each wage input and the biweekly result have independent currencies. Math runs in the last-edited wage currency; the answer converts for display. Hours and days per week are never converted. Missing rates block conversion; stale rates warn but still convert. Biweekly means every two weeks (26 periods/year), not twice per month.';

function inputsEqual(a: BiweeklyPayInput, b: BiweeklyPayInput): boolean {
  return (
    a.sourceField === b.sourceField &&
    a.annualSalary === b.annualSalary &&
    a.annualSalaryCurrency === b.annualSalaryCurrency &&
    a.monthlyWage === b.monthlyWage &&
    a.monthlyWageCurrency === b.monthlyWageCurrency &&
    a.weeklyWage === b.weeklyWage &&
    a.weeklyWageCurrency === b.weeklyWageCurrency &&
    a.dailyWage === b.dailyWage &&
    a.dailyWageCurrency === b.dailyWageCurrency &&
    a.hourlyWage === b.hourlyWage &&
    a.hourlyWageCurrency === b.hourlyWageCurrency &&
    a.hoursPerWeek === b.hoursPerWeek &&
    a.daysPerWeek === b.daysPerWeek &&
    a.biweeklyCurrency === b.biweeklyCurrency &&
    a.wagesOpen === b.wagesOpen &&
    a.resultsOpen === b.resultsOpen
  );
}

function sourceCurrencyOf(state: BiweeklyPayInput): SupportedCurrency {
  switch (state.sourceField) {
    case 'annual':
      return state.annualSalaryCurrency;
    case 'monthly':
      return state.monthlyWageCurrency;
    case 'weekly':
      return state.weeklyWageCurrency;
    case 'daily':
      return state.dailyWageCurrency;
    case 'hourly':
      return state.hourlyWageCurrency;
  }
}

function sourceRawOf(state: BiweeklyPayInput): string {
  switch (state.sourceField) {
    case 'annual':
      return state.annualSalary;
    case 'monthly':
      return state.monthlyWage;
    case 'weekly':
      return state.weeklyWage;
    case 'daily':
      return state.dailyWage;
    case 'hourly':
      return state.hourlyWage;
  }
}

export function BiweeklyPayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BiweeklyPayInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<BiweeklyPayInput>(() => defaults);
  const [errors, setErrors] = React.useState<BiweeklyPayFieldErrors>({});
  const [result, setResult] = React.useState<BiweeklyPayResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: BiweeklyPayInput) => {
    const validation = validateBiweeklyPayInput(next, rates);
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

  const handleWageCurrencyChange = (
    field: BiweeklyPaySourceField,
    next: SupportedCurrency
  ) => {
    const currencyKey = {
      annual: 'annualSalaryCurrency',
      monthly: 'monthlyWageCurrency',
      weekly: 'weeklyWageCurrency',
      daily: 'dailyWageCurrency',
      hourly: 'hourlyWageCurrency',
    }[field] as keyof BiweeklyPayInput;
    const amountKey = {
      annual: 'annualSalary',
      monthly: 'monthlyWage',
      weekly: 'weeklyWage',
      daily: 'dailyWage',
      hourly: 'hourlyWage',
    }[field] as keyof BiweeklyPayInput;

    const currentCurrency = input[currencyKey] as SupportedCurrency;
    if (currentCurrency === next) return;

    if (input.sourceField === field) {
      const converted = convertFieldAmount(
        sourceRawOf(input),
        currentCurrency,
        next
      );
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({
        ...input,
        [currencyKey]: next,
        [amountKey]: converted.text,
      } as BiweeklyPayInput);
      return;
    }

    if (!canConvertPair(sourceCurrencyOf(input), next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [currencyKey]: next } as BiweeklyPayInput);
  };

  const handleBiweeklyCurrencyChange = (next: SupportedCurrency) => {
    if (input.biweeklyCurrency === next) return;
    if (!canConvertPair(sourceCurrencyOf(input), next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, biweeklyCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateBiweeklyPayInput(fresh, rates);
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
        `Source: ${result.sourceField} wage`,
        `Biweekly: ${getCurrencySymbol(result.biweeklyCurrency)}${result.formattedBiweekly} ${result.biweeklyCurrency}`,
        `Hours/week: ${input.hoursPerWeek}`,
        `Days/week: ${input.daysPerWeek}`,
        `Assumptions: 52 paid weeks/year; 26 biweekly periods (every two weeks, not semi-monthly)`,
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
        <BiweeklyPayForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onWageCurrencyChange={handleWageCurrencyChange}
          onBiweeklyCurrencyChange={handleBiweeklyCurrencyChange}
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
