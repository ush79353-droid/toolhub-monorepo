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
  SalaryCalculatorForm,
  type OutputCurrencyKey,
} from './SalaryCalculatorForm';
import {
  createDefaultInput,
  type SalaryFieldErrors,
  type SalaryInput,
  type SalaryResult,
} from './types';
import { validateSalaryInput } from './validation';

const FX_NOTE =
  'Pay and each result (hourly, daily, weekly, monthly, annual) have their own currency. Salary math runs in the pay currency; results convert for display. Hours, days, holidays, and vacation counts are never converted. Missing rates block conversion; stale rates warn but still convert. Annual uses a 52-week schedule; holidays and paid vacation are not subtracted.';

function inputsEqual(a: SalaryInput, b: SalaryInput): boolean {
  return (
    a.payFrequency === b.payFrequency &&
    a.payAmount === b.payAmount &&
    a.payCurrency === b.payCurrency &&
    a.hoursPerDay === b.hoursPerDay &&
    a.daysPerWeek === b.daysPerWeek &&
    a.holidaysPerYear === b.holidaysPerYear &&
    a.paidVacationPerYear === b.paidVacationPerYear &&
    a.hourlyCurrency === b.hourlyCurrency &&
    a.dailyCurrency === b.dailyCurrency &&
    a.weeklyCurrency === b.weeklyCurrency &&
    a.monthlyCurrency === b.monthlyCurrency &&
    a.annualCurrency === b.annualCurrency &&
    a.scheduleOpen === b.scheduleOpen &&
    a.resultsOpen === b.resultsOpen
  );
}

export function SalaryCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<SalaryInput>(() => defaults);
  const [input, setInput] = React.useState<SalaryInput>(() => defaults);
  const [errors, setErrors] = React.useState<SalaryFieldErrors>({});
  const [result, setResult] = React.useState<SalaryResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: SalaryInput) => {
    const validation = validateSalaryInput(next, rates);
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

  const handlePayCurrencyChange = (next: SupportedCurrency) => {
    if (input.payCurrency === next) return;
    const converted = convertFieldAmount(
      input.payAmount,
      input.payCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      payCurrency: next,
      payAmount: converted.text,
    });
  };

  const handleOutputCurrencyChange = (
    key: OutputCurrencyKey,
    next: SupportedCurrency
  ) => {
    if (input[key] === next) return;
    if (!canConvertPair(input.payCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [key]: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateSalaryInput(fresh, rates);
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
        `Pay: ${getCurrencySymbol(input.payCurrency)}${input.payAmount} ${input.payCurrency} (per hour)`,
        `Hours/day: ${input.hoursPerDay}`,
        `Days/week: ${input.daysPerWeek}`,
        `Holidays/year: ${input.holidaysPerYear} (not deducted)`,
        `Paid vacation/year: ${input.paidVacationPerYear} (not deducted)`,
        `Hourly: ${getCurrencySymbol(result.hourlyCurrency)}${result.formattedHourly} ${result.hourlyCurrency}`,
        `Daily: ${getCurrencySymbol(result.dailyCurrency)}${result.formattedDaily} ${result.dailyCurrency}`,
        `Weekly: ${getCurrencySymbol(result.weeklyCurrency)}${result.formattedWeekly} ${result.weeklyCurrency}`,
        `Monthly: ${getCurrencySymbol(result.monthlyCurrency)}${result.formattedMonthly} ${result.monthlyCurrency}`,
        `Annual: ${getCurrencySymbol(result.annualCurrency)}${result.formattedAnnual} ${result.annualCurrency}`,
        `Assumptions: weekly hours = hours/day × days/week; annual days = days/week × 52; holidays/vacation not subtracted`,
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
        <SalaryCalculatorForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onPayCurrencyChange={handlePayCurrencyChange}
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
