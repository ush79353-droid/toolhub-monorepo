'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { TaxBracketForm } from './TaxBracketForm';
import { FILING_STATUS_LABELS } from './tax-parameters';
import {
  createDefaultInput,
  type TaxBracketCalculatorInput,
  type TaxBracketCalculatorResult,
  type TaxBracketFieldErrors,
} from './types';
import { validateTaxBracketCalculatorInput } from './validation';

function inputsEqual(
  a: TaxBracketCalculatorInput,
  b: TaxBracketCalculatorInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TaxBracketCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState(defaults);
  const [errors, setErrors] = React.useState<TaxBracketFieldErrors>({});
  const [result, setResult] =
    React.useState<TaxBracketCalculatorResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: TaxBracketCalculatorInput) => {
    setInput(next);
    const validation = validateTaxBracketCalculatorInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateTaxBracketCalculatorInput(fresh);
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
        `Tax year: ${result.taxYear}`,
        `Filing status: ${FILING_STATUS_LABELS[result.filingStatus]}`,
        `Income entered: $${result.formattedIncomeEntered}`,
        `Deductions: $${result.formattedDeductions}`,
        `Taxable income used: $${result.formattedTaxableIncome}`,
        `Estimated federal tax: $${result.formattedEstimatedTax}`,
        `Marginal rate: ${result.formattedMarginalRate}%`,
        `Effective rate: ${result.formattedEffectiveRate === '; ' ? '; ':`${result.formattedEffectiveRate}%`}`,
        result.sourceNote,
        'Educational estimate only; not a complete Form 1040.',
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
            Fixed USD federal ordinary-income brackets. No FX conversion.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TaxBracketForm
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
