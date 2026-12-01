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
import { IllinoisOvertimeForm } from './IllinoisOvertimeForm';
import {
  createDefaultInput,
  type IllinoisOvertimeFieldErrors,
  type IllinoisOvertimeInput,
  type IllinoisOvertimeResult,
} from './types';
import { validateIllinoisOvertimeInput } from './validation';

const FX_NOTE =
  'Money fields use independent currencies with real FX. Hours, time units, and the overtime multiplier are never currency-converted. This estimate does not verify Illinois overtime eligibility or weekly-hours thresholds.';

function inputsEqual(a: IllinoisOvertimeInput, b: IllinoisOvertimeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function IllinoisOvertimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateIllinoisOvertimeInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<IllinoisOvertimeInput>(() => defaults);
  const [input, setInput] = React.useState<IllinoisOvertimeInput>(() => defaults);
  const [errors, setErrors] = React.useState<IllinoisOvertimeFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<IllinoisOvertimeResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: IllinoisOvertimeInput) => {
    setInput(next);
    const validation = validateIllinoisOvertimeInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateIllinoisOvertimeInput(fresh, rates);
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
        `Regular pay: ${getCurrencySymbol(input.regularPayCurrency)}${input.regularPay} / ${input.regularPayPeriod}`,
        `Regular work time: ${input.regularWorkTime} ${input.regularWorkDurationUnit} / ${input.regularWorkFrequency}`,
        `Total regular pay: ${getCurrencySymbol(input.totalRegularPayCurrency)}${result.formattedTotalRegularPay} / ${input.totalRegularPayFrequency}`,
        `Overtime multiplier: ${input.overtimeMultiplier}`,
        `Overtime pay: ${getCurrencySymbol(input.overtimePayCurrency)}${result.formattedHourlyOvertimeRate} / ${input.overtimePayPeriod}`,
        `Overtime hours: ${input.overtimeHours || '0'} ${input.overtimeHoursDurationUnit} / ${input.overtimeHoursFrequency}`,
        `Total overtime pay: ${getCurrencySymbol(input.totalOvertimePayCurrency)}${result.formattedTotalOvertimePay} / ${input.totalOvertimePayFrequency}`,
        `Total pay: ${getCurrencySymbol(input.totalPayCurrency)}${result.formattedTotalPay} / ${input.totalPayFrequency}`,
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
        <IllinoisOvertimeForm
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
