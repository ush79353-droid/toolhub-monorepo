'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { IncomeElasticityOfDemandForm } from './IncomeElasticityOfDemandForm';
import { IncomeElasticityOfDemandResults } from './IncomeElasticityOfDemandResults';
import {
  createDefaultInput,
  type IncomeElasticityOfDemandFieldErrors,
  type IncomeElasticityOfDemandInput,
  type IncomeElasticityOfDemandResult,
} from './types';
import { validateIncomeElasticityOfDemandInput } from './validation';

function inputsEqual(
  a: IncomeElasticityOfDemandInput,
  b: IncomeElasticityOfDemandInput
): boolean {
  return (
    a.method === b.method &&
    a.incomePeriod1 === b.incomePeriod1 &&
    a.incomePeriod2 === b.incomePeriod2 &&
    a.quantityPeriod1 === b.quantityPeriod1 &&
    a.quantityPeriod2 === b.quantityPeriod2 &&
    a.currency === b.currency
  );
}

export function IncomeElasticityOfDemandCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] =
    React.useState<IncomeElasticityOfDemandInput>(() => defaults);
  const [input, setInput] = React.useState<IncomeElasticityOfDemandInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<IncomeElasticityOfDemandFieldErrors>({});
  const [result, setResult] =
    React.useState<IncomeElasticityOfDemandResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: IncomeElasticityOfDemandInput) => {
    const validation = validateIncomeElasticityOfDemandInput(next);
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
    const validation = validateIncomeElasticityOfDemandInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable =
    result &&
    result.formattedIncomeElasticity != null &&
    result.status === 'valid';
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Method: ${result.method === 'midpoint' ? 'Midpoint' : 'Standard'}`,
        `Change in income: ${result.formattedIncomePercentageChange}%`,
        `Change in quantity: ${result.formattedQuantityPercentageChange}%`,
        `YED: ${result.formattedIncomeElasticity}`,
        'Formula: YED = %ΔQd / %ΔY',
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
            YED = %Δ quantity demanded ÷ %Δ income (Standard or Midpoint).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <IncomeElasticityOfDemandForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <IncomeElasticityOfDemandResults result={result} />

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
