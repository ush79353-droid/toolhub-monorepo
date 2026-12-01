'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { CapRateForm } from './CapRateForm';
import { CapRateResults } from './CapRateResults';
import {
  createDefaultInput,
  type CapRateFieldErrors,
  type CapRateInput,
  type CapRateResult,
} from './types';
import { validateCapRateInput } from './validation';

function inputsEqual(a: CapRateInput, b: CapRateInput): boolean {
  return (
    a.propertyValue === b.propertyValue &&
    a.grossRentalIncome === b.grossRentalIncome &&
    a.incomePeriod === b.incomePeriod &&
    a.otherIncome === b.otherIncome &&
    a.vacancyRate === b.vacancyRate &&
    a.operatingExpenses === b.operatingExpenses &&
    a.reverseNoi === b.reverseNoi &&
    a.reverseCapRate === b.reverseCapRate &&
    a.requiredPropertyValue === b.requiredPropertyValue &&
    a.targetCapRate === b.targetCapRate &&
    a.currency === b.currency
  );
}

export function CapRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CapRateInput>(() => defaults);
  const [input, setInput] = React.useState<CapRateInput>(() => defaults);
  const [errors, setErrors] = React.useState<CapRateFieldErrors>({});
  const [result, setResult] = React.useState<CapRateResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CapRateInput) => {
    const validation = validateCapRateInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCapRateInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.formattedCapRate !== null
          ? `Cap rate: ${result.formattedCapRate}%`
          : null,
        result.formattedNoi
          ? `Annual NOI: ${symbol}${result.formattedNoi} ${result.currency}`
          : null,
        result.formattedEffectiveGrossIncome
          ? `Effective gross income: ${symbol}${result.formattedEffectiveGrossIncome} ${result.currency}`
          : null,
        result.formattedExpenseRatio !== null
          ? `Operating expense ratio: ${result.formattedExpenseRatio}%`
          : null,
        result.formattedEstimatedPropertyValue
          ? `Estimated value (from cap rate): ${symbol}${result.formattedEstimatedPropertyValue} ${result.currency}`
          : null,
        result.formattedRequiredAnnualNoi
          ? `Required annual NOI: ${symbol}${result.formattedRequiredAnnualNoi} ${result.currency}`
          : null,
        'Formulas: Cap Rate = NOI / Value × 100; Value = NOI / (Rate/100); Required NOI = Value × Rate/100',
        'Debt service is excluded from NOI. Cap rate is not a complete investment return.',
      ]
        .filter(Boolean)
        .join('\n')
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
            Estimate capitalization rate from NOI and property value, or reverse
            to a value and required income target.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CapRateForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <CapRateResults result={result} />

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
