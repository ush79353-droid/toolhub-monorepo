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
import {
  WageToSalaryForm,
  type OutputCurrencyKey,
} from './WageToSalaryForm';
import {
  createDefaultInput,
  type WageSourceField,
  type WageToSalaryFieldErrors,
  type WageToSalaryInput,
  type WageToSalaryResult,
} from './types';
import { validateWageToSalaryInput } from './validation';

const FX_NOTE =
  'Each wage input and each salary result has its own currency. Math runs in the last-edited wage currency; other amounts convert for display. Hours and days per week are never converted. Missing rates block conversion; stale rates warn but still convert. Annualization uses 52 paid weeks.';

function inputsEqual(a: WageToSalaryInput, b: WageToSalaryInput): boolean {
  return (
    a.sourceField === b.sourceField &&
    a.hourlyWage === b.hourlyWage &&
    a.hourlyWageCurrency === b.hourlyWageCurrency &&
    a.dailyWage === b.dailyWage &&
    a.dailyWageCurrency === b.dailyWageCurrency &&
    a.weeklyWage === b.weeklyWage &&
    a.weeklyWageCurrency === b.weeklyWageCurrency &&
    a.hoursPerWeek === b.hoursPerWeek &&
    a.daysPerWeek === b.daysPerWeek &&
    a.monthlyCurrency === b.monthlyCurrency &&
    a.yearlyCurrency === b.yearlyCurrency &&
    a.wageInfoOpen === b.wageInfoOpen &&
    a.workingDaysOpen === b.workingDaysOpen &&
    a.resultsOpen === b.resultsOpen
  );
}

export function WageToSalaryCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<WageToSalaryInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<WageToSalaryInput>(() => defaults);
  const [errors, setErrors] = React.useState<WageToSalaryFieldErrors>({});
  const [result, setResult] = React.useState<WageToSalaryResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: WageToSalaryInput) => {
    const validation = validateWageToSalaryInput(next, rates);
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

  const sourceCurrency = (state: WageToSalaryInput): SupportedCurrency => {
    if (state.sourceField === 'hourly') return state.hourlyWageCurrency;
    if (state.sourceField === 'daily') return state.dailyWageCurrency;
    return state.weeklyWageCurrency;
  };

  const handleWageCurrencyChange = (
    field: WageSourceField,
    next: SupportedCurrency
  ) => {
    if (field === 'hourly') {
      if (input.hourlyWageCurrency === next) return;
      if (input.sourceField === 'hourly') {
        const converted = convertFieldAmount(
          input.hourlyWage,
          input.hourlyWageCurrency,
          next
        );
        if (!converted.ok) {
          setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
          return;
        }
        apply({
          ...input,
          hourlyWageCurrency: next,
          hourlyWage: converted.text,
        });
        return;
      }
      if (!canConvertPair(sourceCurrency(input), next)) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({ ...input, hourlyWageCurrency: next });
      return;
    }

    if (field === 'daily') {
      if (input.dailyWageCurrency === next) return;
      if (input.sourceField === 'daily') {
        const converted = convertFieldAmount(
          input.dailyWage,
          input.dailyWageCurrency,
          next
        );
        if (!converted.ok) {
          setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
          return;
        }
        apply({
          ...input,
          dailyWageCurrency: next,
          dailyWage: converted.text,
        });
        return;
      }
      if (!canConvertPair(sourceCurrency(input), next)) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({ ...input, dailyWageCurrency: next });
      return;
    }

    if (input.weeklyWageCurrency === next) return;
    if (input.sourceField === 'weekly') {
      const converted = convertFieldAmount(
        input.weeklyWage,
        input.weeklyWageCurrency,
        next
      );
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({
        ...input,
        weeklyWageCurrency: next,
        weeklyWage: converted.text,
      });
      return;
    }
    if (!canConvertPair(sourceCurrency(input), next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, weeklyWageCurrency: next });
  };

  const handleOutputCurrencyChange = (
    key: OutputCurrencyKey,
    next: SupportedCurrency
  ) => {
    if (input[key] === next) return;
    if (!canConvertPair(sourceCurrency(input), next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [key]: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateWageToSalaryInput(fresh, rates);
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
        `Hourly: ${getCurrencySymbol(result.hourlyWageCurrency)}${result.formattedHourly} ${result.hourlyWageCurrency}`,
        `Daily: ${getCurrencySymbol(result.dailyWageCurrency)}${result.formattedDaily} ${result.dailyWageCurrency}`,
        `Weekly: ${getCurrencySymbol(result.weeklyWageCurrency)}${result.formattedWeekly} ${result.weeklyWageCurrency}`,
        `Hours/week: ${input.hoursPerWeek}`,
        `Days/week: ${input.daysPerWeek}`,
        `Monthly: ${getCurrencySymbol(result.monthlyCurrency)}${result.formattedMonthly} ${result.monthlyCurrency}`,
        `Yearly: ${getCurrencySymbol(result.yearlyCurrency)}${result.formattedYearly} ${result.yearlyCurrency}`,
        `Assumptions: weekly from last-edited wage; yearly = weekly×52; monthly = weekly×52/12`,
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
        <WageToSalaryForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onWageCurrencyChange={handleWageCurrencyChange}
          onOutputCurrencyChange={handleOutputCurrencyChange}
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
