'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CommissionForm } from './CommissionForm';
import {
  createDefaultInput,
  type CommissionFieldErrors,
  type CommissionInput,
  type CommissionResult,
} from './types';
import { validateCommissionInput } from './validation';

function inputsEqual(a: CommissionInput, b: CommissionInput): boolean {
  return (
    a.salesPrice === b.salesPrice &&
    a.commissionRate === b.commissionRate &&
    a.commission === b.commission
  );
}

export function CommissionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateCommissionInput(defaults);
  const [baseline, setBaseline] = React.useState<CommissionInput>(() => defaults);
  const [input, setInput] = React.useState<CommissionInput>(() => defaults);
  const [errors, setErrors] = React.useState<CommissionFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<CommissionResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const applyDraft = (next: CommissionInput) => {
    setInput(next);
    const partial = validateCommissionInput(next);
    setErrors(partial.errors);
  };

  const handleCalculate = () => {
    const validation = validateCommissionInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCommissionInput(fresh);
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
        `Sales price: $${result.formattedSalesPrice}`,
        `Commission rate: ${result.formattedCommissionRate}%`,
        `Commission: $${result.formattedCommission}`,
        `Solved: ${result.solvedField}`,
        result.summaryText,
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
            Simple percentage commission in USD. Leave one field blank and click Calculate.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CommissionForm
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
