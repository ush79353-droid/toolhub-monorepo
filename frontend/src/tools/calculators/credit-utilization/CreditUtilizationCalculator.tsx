'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { CreditUtilizationForm } from './CreditUtilizationForm';
import { CreditUtilizationResults } from './CreditUtilizationResults';
import {
  createDefaultInput,
  createEmptyInput,
  type CreditUtilizationFieldErrors,
  type CreditUtilizationInput,
  type CreditUtilizationResult,
} from './types';
import { validateCreditUtilizationInput } from './validation';

function inputsEqual(
  a: CreditUtilizationInput,
  b: CreditUtilizationInput
): boolean {
  if (
    a.currency !== b.currency ||
    a.targetUtilization !== b.targetUtilization ||
    a.lines.length !== b.lines.length
  ) {
    return false;
  }
  return a.lines.every(
    (line, i) =>
      line.id === b.lines[i]?.id &&
      line.moneyUsed === b.lines[i]?.moneyUsed &&
      line.creditLimit === b.lines[i]?.creditLimit
  );
}

export function CreditUtilizationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CreditUtilizationInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CreditUtilizationInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<CreditUtilizationFieldErrors>({});
  const [result, setResult] = React.useState<CreditUtilizationResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: CreditUtilizationInput) => {
    const validation = validateCreditUtilizationInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = result != null;
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Credit utilization: ${result!.formattedUtilization}%`,
        `Total used: ${symbol}${result!.formattedTotalUsed}`,
        `Total limit: ${symbol}${result!.formattedTotalLimit}`,
        `Available: ${symbol}${result!.formattedAvailable}`,
        `Lines: ${result!.creditLineCount}`,
        `Target: ${result!.targetUtilization}% · Reduction needed: ${symbol}${result!.formattedReduction}`,
        'CU = Σ used / Σ limits × 100.',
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
            Revolving credit used ÷ total revolving limits.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CreditUtilizationForm
          input={input}
          errors={errors}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <CreditUtilizationResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
