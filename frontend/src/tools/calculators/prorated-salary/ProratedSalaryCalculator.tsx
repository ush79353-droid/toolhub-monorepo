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
import { ProratedSalaryForm } from './ProratedSalaryForm';
import {
  createDefaultInput,
  type ProratedSalaryFieldErrors,
  type ProratedSalaryInput,
  type ProratedSalaryResult,
} from './types';
import { validateProratedSalaryInput } from './validation';

const FX_NOTE =
  'Gross salary and prorated salary each have their own currency. Proration runs in the gross-salary currency after normalizing the pay period to a monthly amount; the result converts for display. Year, month, days, holidays, leave, and workweek settings are never FX-converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: ProratedSalaryInput, b: ProratedSalaryInput): boolean {
  return (
    a.year === b.year &&
    a.month === b.month &&
    a.grossSalary === b.grossSalary &&
    a.grossSalaryCurrency === b.grossSalaryCurrency &&
    a.payPeriod === b.payPeriod &&
    a.daysWorked === b.daysWorked &&
    a.holidays === b.holidays &&
    a.approvedLeave === b.approvedLeave &&
    a.workdaysPerWeek === b.workdaysPerWeek &&
    a.daysOff.length === b.daysOff.length &&
    a.daysOff.every((d, i) => d === b.daysOff[i]) &&
    a.resultCurrency === b.resultCurrency &&
    a.scheduleOpen === b.scheduleOpen &&
    a.daysOffOpen === b.daysOffOpen
  );
}

export function ProratedSalaryCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateProratedSalaryInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<ProratedSalaryInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<ProratedSalaryInput>(() => defaults);
  const [errors, setErrors] = React.useState<ProratedSalaryFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<ProratedSalaryResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: ProratedSalaryInput) => {
    const validation = validateProratedSalaryInput(next, rates);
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

  const handleGrossCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.grossSalaryCurrency) return;
    const converted = convertFieldAmount(
      input.grossSalary,
      input.grossSalaryCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      grossSalaryCurrency: next,
      grossSalary: converted.text,
    });
  };

  const handleResultCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.resultCurrency) return;
    if (!canConvertPair(input.grossSalaryCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, resultCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateProratedSalaryInput(fresh, rates);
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
        `Month: ${input.month}/${input.year}`,
        `Gross: ${getCurrencySymbol(input.grossSalaryCurrency)}${input.grossSalary} ${input.grossSalaryCurrency} / ${input.payPeriod}`,
        `Days worked: ${input.daysWorked}; holidays: ${input.holidays}; leave: ${input.approvedLeave}`,
        `Scheduled working days: ${result.scheduledWorkingDays}`,
        `Payable days: ${result.payableDays}`,
        `Prorated salary: ${getCurrencySymbol(result.resultCurrency)}${result.formattedProratedSalary} ${result.resultCurrency}`,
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
        <ProratedSalaryForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onGrossCurrencyChange={handleGrossCurrencyChange}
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
