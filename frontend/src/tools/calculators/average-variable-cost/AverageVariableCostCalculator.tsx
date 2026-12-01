'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { AverageVariableCostForm } from './AverageVariableCostForm';
import { AverageVariableCostResults } from './AverageVariableCostResults';
import {
  createDefaultInput,
  type AverageVariableCostFieldErrors,
  type AverageVariableCostInput,
  type AverageVariableCostResult,
} from './types';
import { validateAverageVariableCostInput } from './validation';

function inputsEqual(
  a: AverageVariableCostInput,
  b: AverageVariableCostInput
): boolean {
  return (
    a.mode === b.mode &&
    a.variableCosts === b.variableCosts &&
    a.totalOutput === b.totalOutput &&
    a.averageVariableCost === b.averageVariableCost &&
    a.currency === b.currency &&
    a.outputUnit === b.outputUnit
  );
}

export function AverageVariableCostCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<AverageVariableCostInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<AverageVariableCostInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<AverageVariableCostFieldErrors>({});
  const [result, setResult] =
    React.useState<AverageVariableCostResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: AverageVariableCostInput) => {
    const validation = validateAverageVariableCostInput(next);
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
    const validation = validateAverageVariableCostInput(fresh);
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
        `Variable costs: ${symbol}${result.formattedVariableCosts}`,
        `Total output: ${result.formattedTotalOutput} ${result.outputUnit}`,
        `Average variable cost: ${symbol}${result.formattedAverageVariableCost}/${result.outputUnit}`,
        'Formula: AVC = VC / Q',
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
            Calculate average variable cost per unit from total variable costs
 and output, or reverse-solve VC or Q.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AverageVariableCostForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <AverageVariableCostResults result={result} />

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
