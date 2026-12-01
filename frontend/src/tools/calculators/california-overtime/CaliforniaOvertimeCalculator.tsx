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
import { CaliforniaOvertimeForm } from './CaliforniaOvertimeForm';
import {
  createDefaultInput,
  type CaliforniaOvertimeFieldErrors,
  type CaliforniaOvertimeInput,
  type CaliforniaOvertimeResult,
} from './types';
import { validateCaliforniaOvertimeInput } from './validation';

const FX_NOTE =
  'Money fields use independent currencies with real FX. Time units and the overtime multiplier are never currency-converted. This estimate does not apply California daily overtime, double time, or seventh-day rules.';

function inputsEqual(a: CaliforniaOvertimeInput, b: CaliforniaOvertimeInput): boolean {
  return (
    a.regularPay === b.regularPay &&
    a.regularPayCurrency === b.regularPayCurrency &&
    a.regularPayUnit === b.regularPayUnit &&
    a.regularWorkTime === b.regularWorkTime &&
    a.regularWorkPeriod === b.regularWorkPeriod &&
    a.totalRegularPayCurrency === b.totalRegularPayCurrency &&
    a.overtimeMultiplier === b.overtimeMultiplier &&
    a.overtimePayCurrency === b.overtimePayCurrency &&
    a.overtimePayUnit === b.overtimePayUnit &&
    a.overtimeHours === b.overtimeHours &&
    a.overtimeHoursPeriod === b.overtimeHoursPeriod &&
    a.totalOvertimePayCurrency === b.totalOvertimePayCurrency &&
    a.totalPayCurrency === b.totalPayCurrency
  );
}

export function CaliforniaOvertimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateCaliforniaOvertimeInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<CaliforniaOvertimeInput>(() => defaults);
  const [input, setInput] = React.useState<CaliforniaOvertimeInput>(() => defaults);
  const [errors, setErrors] = React.useState<CaliforniaOvertimeFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<CaliforniaOvertimeResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: CaliforniaOvertimeInput) => {
    setInput(next);
    const validation = validateCaliforniaOvertimeInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCaliforniaOvertimeInput(fresh, rates);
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
        `Regular pay: ${getCurrencySymbol(input.regularPayCurrency)}${input.regularPay} / ${input.regularPayUnit}`,
        `Regular work time: ${input.regularWorkTime} hours / ${input.regularWorkPeriod}`,
        `Total regular pay: ${getCurrencySymbol(input.totalRegularPayCurrency)}${result.formattedTotalRegularPay} / month`,
        `Overtime multiplier: ${input.overtimeMultiplier}`,
        `Overtime pay: ${getCurrencySymbol(input.overtimePayCurrency)}${result.formattedOvertimePay} / ${input.overtimePayUnit}`,
        `Overtime hours: ${input.overtimeHours || '0'} hours / ${input.overtimeHoursPeriod}`,
        `Total overtime pay: ${getCurrencySymbol(input.totalOvertimePayCurrency)}${result.formattedTotalOvertimePay} / month`,
        `Total pay: ${getCurrencySymbol(input.totalPayCurrency)}${result.formattedTotalPay} / month`,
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
        <CaliforniaOvertimeForm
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
