'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareResultText } from './calculation';
import { PhilippinesIncomeTaxForm } from './PhilippinesIncomeTaxForm';
import {
  createDefaultInput,
  inputsEqual,
  type PhilippinesIncomeTaxFieldErrors,
  type PhilippinesIncomeTaxInput,
  type PhilippinesIncomeTaxResult,
} from './types';
import { validatePhilippinesIncomeTaxInput } from './validation';

export function PhilippinesIncomeTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initialValidation = validatePhilippinesIncomeTaxInput(defaults);
  const [baseline, setBaseline] = React.useState<PhilippinesIncomeTaxInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PhilippinesIncomeTaxInput>(() => defaults);
  const [errors, setErrors] = React.useState<PhilippinesIncomeTaxFieldErrors>(
    () => initialValidation.errors
  );
  const [result, setResult] = React.useState<PhilippinesIncomeTaxResult | null>(
    () => (initialValidation.isValid ? initialValidation.result : null)
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PhilippinesIncomeTaxInput) => {
    const validation = validatePhilippinesIncomeTaxInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validatePhilippinesIncomeTaxInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const summary = result
    ? shareResultText({
        title: metadata.title,
        monthlyIncomeRaw: input.monthlyIncome,
        result: {
          taxYearLabel: result.taxYearLabel,
          employmentStatus: result.employmentStatus,
          formattedSss: result.formattedSss,
          formattedPhilHealth: result.formattedPhilHealth,
          formattedPagIbig: result.formattedPagIbig,
          formattedTotalContributions: result.formattedTotalContributions,
          formattedTaxableIncome: result.formattedTaxableIncome,
          formattedWithholdingTax: result.formattedWithholdingTax,
          taxLabel: result.taxLabel,
          formattedNetPayAfterTax: result.formattedNetPayAfterTax,
          formattedTotalDeductions: result.formattedTotalDeductions,
          formattedNetPayAfterDeductions: result.formattedNetPayAfterDeductions,
        },
      })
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
            CY 2025 Philippines payroll estimate in ₱. Choose employed or self-employed, then enter
            monthly income.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PhilippinesIncomeTaxForm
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
