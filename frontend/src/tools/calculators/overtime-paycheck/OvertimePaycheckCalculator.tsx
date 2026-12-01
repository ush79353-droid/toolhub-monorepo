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
import { OvertimePaycheckForm } from './OvertimePaycheckForm';
import {
  createDefaultInput,
  type OvertimeFieldErrors,
  type OvertimeInput,
  type OvertimeResult,
} from './types';
import { validateOvertimeInput } from './validation';

const FX_NOTE =
  'Money fields each have their own currency. Rates and totals normalize into the regular-pay currency for math, then re-express for display. Changing a currency converts that amount so the economics stay the same. Hours and multipliers are never converted.';

function inputsEqual(a: OvertimeInput, b: OvertimeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function OvertimePaycheckCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateOvertimeInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<OvertimeInput>(() => defaults);
  const [input, setInput] = React.useState<OvertimeInput>(() => defaults);
  const [errors, setErrors] = React.useState<OvertimeFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<OvertimeResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: OvertimeInput) => {
    setInput(next);
    const validation = validateOvertimeInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateOvertimeInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Regular pay: ${getCurrencySymbol(input.regularPayCurrency)}${input.regularPay}/${input.regularPayPeriod}`,
        `Regular work time: ${input.regularWorkTime} ${input.regularWorkDurationUnit}/${input.regularWorkFrequency}`,
        `Overtime multiplier: ${input.overtimeMultiplier}`,
        `Overtime hours: ${input.overtimeHours} ${input.overtimeHoursDurationUnit}/${input.overtimeHoursFrequency}`,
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
        <OvertimePaycheckForm input={input} errors={errors} result={result} onChange={apply} />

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
