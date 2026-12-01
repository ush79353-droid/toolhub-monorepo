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
  HourlyToSalaryWageForm,
  type OutputCurrencyKey,
} from './HourlyToSalaryWageForm';
import {
  createDefaultInput,
  type HourlyToSalaryWageFieldErrors,
  type HourlyToSalaryWageInput,
  type HourlyToSalaryWageResult,
  type WageSourceField,
} from './types';
import { validateHourlyToSalaryWageInput } from './validation';

const FX_NOTE =
  'Hourly wage, annual salary, and each “Your wage as” field have their own currency. Salary math runs in the last-edited of hourly/annual; other amounts convert for display. Hours per week are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: HourlyToSalaryWageInput,
  b: HourlyToSalaryWageInput
): boolean {
  return (
    a.hoursPerWeek === b.hoursPerWeek &&
    a.sourceField === b.sourceField &&
    a.hourlyWage === b.hourlyWage &&
    a.hourlyWageCurrency === b.hourlyWageCurrency &&
    a.annualSalary === b.annualSalary &&
    a.annualSalaryCurrency === b.annualSalaryCurrency &&
    a.dailyCurrency === b.dailyCurrency &&
    a.monthlyCurrency === b.monthlyCurrency &&
    a.weeklyCurrency === b.weeklyCurrency &&
    a.biweeklyCurrency === b.biweeklyCurrency &&
    a.wageAsOpen === b.wageAsOpen &&
    a.otherIntervalsOpen === b.otherIntervalsOpen
  );
}

export function HourlyToSalaryWageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<HourlyToSalaryWageInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<HourlyToSalaryWageInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<HourlyToSalaryWageFieldErrors>(
    {}
  );
  const [result, setResult] =
    React.useState<HourlyToSalaryWageResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: HourlyToSalaryWageInput) => {
    const validation = validateHourlyToSalaryWageInput(next, rates);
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

  const sourceCurrency = (state: HourlyToSalaryWageInput): SupportedCurrency =>
    state.sourceField === 'hourly'
      ? state.hourlyWageCurrency
      : state.annualSalaryCurrency;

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

    if (input.annualSalaryCurrency === next) return;
    if (input.sourceField === 'annual') {
      const converted = convertFieldAmount(
        input.annualSalary,
        input.annualSalaryCurrency,
        next
      );
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({
        ...input,
        annualSalaryCurrency: next,
        annualSalary: converted.text,
      });
      return;
    }
    if (!canConvertPair(sourceCurrency(input), next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, annualSalaryCurrency: next });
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
    const validation = validateHourlyToSalaryWageInput(fresh, rates);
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
        `Hours/week: ${input.hoursPerWeek}`,
        `Authoritative: ${result.sourceField}`,
        `Hourly: ${getCurrencySymbol(result.hourlyWageCurrency)}${result.formattedHourly} ${result.hourlyWageCurrency}`,
        `Annual: ${getCurrencySymbol(result.annualSalaryCurrency)}${result.formattedAnnual} ${result.annualSalaryCurrency}`,
        `Daily: ${getCurrencySymbol(result.dailyCurrency)}${result.formattedDaily} ${result.dailyCurrency}`,
        `Weekly: ${getCurrencySymbol(result.weeklyCurrency)}${result.formattedWeekly} ${result.weeklyCurrency}`,
        `Biweekly: ${getCurrencySymbol(result.biweeklyCurrency)}${result.formattedBiweekly} ${result.biweeklyCurrency}`,
        `Monthly: ${getCurrencySymbol(result.monthlyCurrency)}${result.formattedMonthly} ${result.monthlyCurrency}`,
        `Assumptions: annual = hourly×hours×52; weekly = hourly×hours; biweekly = weekly×2; monthly = annual/12; daily = weekly/5`,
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
        <HourlyToSalaryWageForm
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
