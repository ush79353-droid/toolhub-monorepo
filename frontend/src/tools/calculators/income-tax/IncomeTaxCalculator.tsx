'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { IncomeTaxForm } from './IncomeTaxForm';
import { formatFilingStatusLabel } from './labels';
import {
  createDefaultInput,
  inputsEqual,
  type IncomeTaxFieldErrors,
  type IncomeTaxInput,
  type IncomeTaxResult,
} from './types';
import { validateIncomeTaxInput } from './validation';

export function IncomeTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateIncomeTaxInput(defaults);
  const [baseline, setBaseline] = React.useState<IncomeTaxInput>(() => defaults);
  const [input, setInput] = React.useState<IncomeTaxInput>(() => defaults);
  const [errors, setErrors] = React.useState<IncomeTaxFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<IncomeTaxResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const applyDraft = (next: IncomeTaxInput) => {
    setInput(next);
    const partial = validateIncomeTaxInput(next);
    setErrors(partial.errors);
  };

  const handleCalculate = () => {
    const validation = validateIncomeTaxInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateIncomeTaxInput(fresh);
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
        `Filing status: ${formatFilingStatusLabel(result.filingStatus)}`,
        `Tax year: ${result.taxYear}`,
        `AGI: $${result.formattedAdjustedGrossIncome}`,
        `Taxable income: $${result.formattedTaxableIncome}`,
        `Tax before credits: $${result.formattedTaxBeforeCredits}`,
        `Credits: $${result.formattedTotalCredits}`,
        `Federal tax: $${result.formattedTaxAfterCredits}`,
        `Federal withholding: $${result.formattedFederalWithholding}`,
        `${result.isRefund ? 'Refund' : 'Tax owed'}: $${result.formattedRefundOrOwed}`,
        `Effective rate: ${result.formattedEffectiveRate}`,
        'Fixed USD. Educational federal estimate only.',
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
            US federal income tax estimate · tax years 2025 &amp; 2026 · fixed USD
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <IncomeTaxForm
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
