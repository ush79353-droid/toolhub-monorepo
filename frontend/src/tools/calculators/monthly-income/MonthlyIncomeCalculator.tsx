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
import { MonthlyIncomeForm } from './MonthlyIncomeForm';
import {
  createDefaultInput,
  type MonthlyIncomeFieldErrors,
  type MonthlyIncomeInput,
  type MonthlyIncomeResult,
  type MonthlyIncomeSourceField,
} from './types';
import { validateMonthlyIncomeInput } from './validation';

const FX_NOTE =
  'Each earnings field and monthly income has its own currency. Math runs in the last-edited earnings currency; other amounts convert for display. Hours, days, and weeks are never converted.';

const CURRENCY_KEY: Record<
  MonthlyIncomeSourceField,
  keyof Pick<
    MonthlyIncomeInput,
    'hourlyCurrency' | 'dailyCurrency' | 'weeklyCurrency' | 'yearlyCurrency'
  >
> = {
  hourly: 'hourlyCurrency',
  daily: 'dailyCurrency',
  weekly: 'weeklyCurrency',
  yearly: 'yearlyCurrency',
};

function inputsEqual(a: MonthlyIncomeInput, b: MonthlyIncomeInput): boolean {
  return (
    a.sourceField === b.sourceField &&
    a.hourly === b.hourly &&
    a.hourlyCurrency === b.hourlyCurrency &&
    a.daily === b.daily &&
    a.dailyCurrency === b.dailyCurrency &&
    a.weekly === b.weekly &&
    a.weeklyCurrency === b.weeklyCurrency &&
    a.yearly === b.yearly &&
    a.yearlyCurrency === b.yearlyCurrency &&
    a.adjustSchedule === b.adjustSchedule &&
    a.hoursPerDay === b.hoursPerDay &&
    a.daysPerWeek === b.daysPerWeek &&
    a.weeksPerYear === b.weeksPerYear &&
    a.monthlyCurrency === b.monthlyCurrency &&
    a.earnOpen === b.earnOpen
  );
}

function sourceCurrency(state: MonthlyIncomeInput): SupportedCurrency {
  return state[CURRENCY_KEY[state.sourceField]];
}

export function MonthlyIncomeCalculator({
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
  const [errors, setErrors] = React.useState<MonthlyIncomeFieldErrors>({});
  const [result, setResult] = React.useState<MonthlyIncomeResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: MonthlyIncomeInput) => {
    const validation = validateMonthlyIncomeInput(next, rates);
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

  const handleEarnCurrencyChange = (
    field: MonthlyIncomeSourceField,
    next: SupportedCurrency
  ) => {
    const cKey = CURRENCY_KEY[field];
    if (input[cKey] === next) return;
    if (input.sourceField === field) {
      const amount = parseMoneyInput(input[field]);
      if (Number.isFinite(amount) && input[field].trim() !== '') {
        if (!canConvertPair(input[cKey], next)) {
          setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
          return;
        }
        const converted = convertCurrency({
          amount,
          from: input[cKey],
          to: next,
          rates: rates.rates,
        });
        if (!converted.ok) {
          setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
          return;
        }
        apply({
          ...input,
          [cKey]: next,
          [field]: moneyAmountToInputString(converted.amount),
        });
        return;
      }
    } else if (!canConvertPair(sourceCurrency(input), next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [cKey]: next });
  };

  const handleMonthlyCurrencyChange = (next: SupportedCurrency) => {
    if (input.monthlyCurrency === next) return;
    if (!canConvertPair(sourceCurrency(input), next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, monthlyCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMonthlyIncomeInput(fresh, rates);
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
        `Source: ${result.sourceField}`,
        `Hourly: ${result.formattedHourly} ${result.hourlyCurrency}`,
        `Daily: ${result.formattedDaily} ${result.dailyCurrency}`,
        `Weekly: ${result.formattedWeekly} ${result.weeklyCurrency}`,
        `Yearly: ${result.formattedYearly} ${result.yearlyCurrency}`,
        `Monthly: ${getCurrencySymbol(result.monthlyCurrency)}${result.formattedMonthly} ${result.monthlyCurrency}`,
        `Schedule: ${input.hoursPerDay}h/day · ${input.daysPerWeek}d/week · ${input.weeksPerYear}w/year`,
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
        <MonthlyIncomeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onEarnCurrencyChange={handleEarnCurrencyChange}
          onMonthlyCurrencyChange={handleMonthlyCurrencyChange}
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
