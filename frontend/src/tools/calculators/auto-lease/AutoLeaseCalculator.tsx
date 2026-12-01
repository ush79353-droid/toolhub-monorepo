'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { AutoLeaseForm } from './AutoLeaseForm';
import {
  createDefaultInput,
  type AutoLeaseFieldErrors,
  type AutoLeaseInput,
  type AutoLeaseResult,
} from './types';
import { validateAutoLeaseInput } from './validation';

function inputsEqual(a: AutoLeaseInput, b: AutoLeaseInput): boolean {
  return (
    a.mode === b.mode &&
    a.autoPrice === b.autoPrice &&
    a.monthlyPayment === b.monthlyPayment &&
    a.leaseTermMonths === b.leaseTermMonths &&
    a.rateType === b.rateType &&
    a.rateValue === b.rateValue &&
    a.downPayment === b.downPayment &&
    a.tradeInValue === b.tradeInValue &&
    a.salesTaxPercent === b.salesTaxPercent &&
    a.residualValue === b.residualValue
  );
}

export function AutoLeaseCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateAutoLeaseInput(defaults);
  const [baseline, setBaseline] = React.useState<AutoLeaseInput>(() => defaults);
  const [input, setInput] = React.useState<AutoLeaseInput>(() => defaults);
  const [errors, setErrors] = React.useState<AutoLeaseFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<AutoLeaseResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const applyDraft = (next: AutoLeaseInput) => {
    setInput(next);
    const partial = validateAutoLeaseInput(next);
    setErrors(partial.errors);
  };

  const handleCalculate = () => {
    const validation = validateAutoLeaseInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateAutoLeaseInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.summaryText,
        `Capitalized cost: $${result.formattedCapitalizedCost}`,
        `Monthly depreciation: $${result.formattedMonthlyDepreciation}`,
        `Monthly finance: $${result.formattedMonthlyFinanceCharge}`,
        `Total lease payments: $${result.formattedTotalLeasePayments}`,
        `Upfront (down): $${result.formattedUpfrontCost}`,
        `Total lease cost: $${result.formattedTotalLeaseCost}`,
        `Sales tax treatment: applied to monthly payment (${result.salesTaxPercent}%)`,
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
            Money-factor auto lease estimate in USD. Switch tabs to price a car or hit a payment
            target.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AutoLeaseForm
          input={input}
          errors={errors}
          result={result}
          onChange={applyDraft}
          onCalculate={handleCalculate}
          onClear={handleReset}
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
