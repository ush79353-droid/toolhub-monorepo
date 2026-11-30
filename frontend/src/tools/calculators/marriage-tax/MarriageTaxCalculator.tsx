'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MarriageTaxForm } from './MarriageTaxForm';
import {
  createDefaultInput,
  type MarriageTaxFieldErrors,
  type MarriageTaxInput,
  type MarriageTaxResult,
} from './types';
import { validateMarriageTaxInput } from './validation';

function inputsEqual(a: MarriageTaxInput, b: MarriageTaxInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function MarriageTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MarriageTaxInput>(() => defaults);
  const [input, setInput] = React.useState<MarriageTaxInput>(() => defaults);
  const [errors, setErrors] = React.useState<MarriageTaxFieldErrors>({});
  const [result, setResult] = React.useState<MarriageTaxResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const handleCalculate = () => {
    const validation = validateMarriageTaxInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Tax year: ${result.taxYear}`,
        `${result.beforeMarriage.label}: $${result.beforeMarriage.formattedTotalTax}`,
        `${result.afterMarriage.label}: $${result.afterMarriage.formattedTotalTax}`,
        `Difference: ${result.verdict} $${result.formattedDifference}`,
        result.assumptionsNote,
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
            Fixed USD · TY 2026 marriage penalty/bonus estimate
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MarriageTaxForm
          input={input}
          errors={errors}
          result={result}
          onChange={setInput}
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
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
