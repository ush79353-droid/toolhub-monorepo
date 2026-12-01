'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { HourlyToSalaryWithOvertimeForm } from './HourlyToSalaryWithOvertimeForm';
import {
  createDefaultInput,
  type HourlyToSalaryWithOvertimeFieldErrors,
  type HourlyToSalaryWithOvertimeInput,
  type HourlyToSalaryWithOvertimeResult,
} from './types';
import { validateHourlyToSalaryWithOvertimeInput } from './validation';

const FX_NOTE =
  'Regular pay and each pay result have their own currency. Changing regular-pay currency converts that amount; result currencies only re-express calculated pay. Hours, time units, and the overtime multiplier are never converted.';

function inputsEqual(a: HourlyToSalaryWithOvertimeInput, b: HourlyToSalaryWithOvertimeInput): boolean {
  return (
    a.regularSectionOpen === b.regularSectionOpen &&
    a.overtimeSectionOpen === b.overtimeSectionOpen &&
    a.regularPay === b.regularPay &&
    a.regularPayCurrency === b.regularPayCurrency &&
    a.regularPayPeriod === b.regularPayPeriod &&
    a.regularWorkTime === b.regularWorkTime &&
    a.regularWorkDurationUnit === b.regularWorkDurationUnit &&
    a.regularWorkFrequency === b.regularWorkFrequency &&
    a.totalRegularPayCurrency === b.totalRegularPayCurrency &&
    a.totalRegularPayFrequency === b.totalRegularPayFrequency &&
    a.overtimeMultiplier === b.overtimeMultiplier &&
    a.overtimePayCurrency === b.overtimePayCurrency &&
    a.overtimePayPeriod === b.overtimePayPeriod &&
    a.overtimeHours === b.overtimeHours &&
    a.overtimeHoursDurationUnit === b.overtimeHoursDurationUnit &&
    a.overtimeHoursFrequency === b.overtimeHoursFrequency &&
    a.totalOvertimePayCurrency === b.totalOvertimePayCurrency &&
    a.totalOvertimePayFrequency === b.totalOvertimePayFrequency &&
    a.totalPayCurrency === b.totalPayCurrency &&
    a.totalPayFrequency === b.totalPayFrequency
  );
}

export function HourlyToSalaryWithOvertimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateHourlyToSalaryWithOvertimeInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<HourlyToSalaryWithOvertimeInput>(() => defaults);
  const [input, setInput] = React.useState<HourlyToSalaryWithOvertimeInput>(() => defaults);
  const [errors, setErrors] = React.useState<HourlyToSalaryWithOvertimeFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<HourlyToSalaryWithOvertimeResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: HourlyToSalaryWithOvertimeInput) => {
    setInput(next);
    const validation = validateHourlyToSalaryWithOvertimeInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateHourlyToSalaryWithOvertimeInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Regular pay: ${getCurrencySymbol(input.regularPayCurrency)}${input.regularPay}/${input.regularPayPeriod}`,
        `Regular work time: ${input.regularWorkTime} ${input.regularWorkDurationUnit}/${input.regularWorkFrequency}`,
        `Overtime multiplier: ${input.overtimeMultiplier}`,
        `Overtime hours: ${input.overtimeHours || '0'} ${input.overtimeHoursDurationUnit}/${input.overtimeHoursFrequency}`,
        `Total regular pay: ${getCurrencySymbol(input.totalRegularPayCurrency)}${result.formattedTotalRegularPay}/${input.totalRegularPayFrequency}`,
        `Overtime pay: ${getCurrencySymbol(input.overtimePayCurrency)}${result.formattedHourlyOvertimeRate}/${input.overtimePayPeriod}`,
        `Total overtime pay: ${getCurrencySymbol(input.totalOvertimePayCurrency)}${result.formattedTotalOvertimePay}/${input.totalOvertimePayFrequency}`,
        `Total pay: ${getCurrencySymbol(input.totalPayCurrency)}${result.formattedTotalPay}/${input.totalPayFrequency}`,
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HourlyToSalaryWithOvertimeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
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
