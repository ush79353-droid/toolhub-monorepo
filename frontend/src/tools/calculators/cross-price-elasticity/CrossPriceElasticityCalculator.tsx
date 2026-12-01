'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { CrossPriceElasticityForm } from './CrossPriceElasticityForm';
import { CrossPriceElasticityResults } from './CrossPriceElasticityResults';
import {
  createDefaultInput,
  type CrossPriceElasticityFieldErrors,
  type CrossPriceElasticityInput,
  type CrossPriceElasticityResult,
} from './types';
import { validateCrossPriceElasticityInput } from './validation';

function inputsEqual(
  a: CrossPriceElasticityInput,
  b: CrossPriceElasticityInput
): boolean {
  return (
    a.method === b.method &&
    a.initialPriceA === b.initialPriceA &&
    a.initialDemandB === b.initialDemandB &&
    a.finalPriceA === b.finalPriceA &&
    a.finalDemandB === b.finalDemandB &&
    a.currency === b.currency &&
    a.quantityUnit === b.quantityUnit
  );
}

export function CrossPriceElasticityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CrossPriceElasticityInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CrossPriceElasticityInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<CrossPriceElasticityFieldErrors>({});
  const [result, setResult] =
    React.useState<CrossPriceElasticityResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CrossPriceElasticityInput) => {
    const validation = validateCrossPriceElasticityInput(next);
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
    const validation = validateCrossPriceElasticityInput(fresh);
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
        `Method: ${result.method === 'midpoint' ? 'midpoint' : 'initial-value'}`,
        `PA1: ${symbol}${input.initialPriceA} · PA2: ${symbol}${input.finalPriceA}`,
        `QB1: ${input.initialDemandB} · QB2: ${input.finalDemandB} ${result.quantityUnit}`,
        `%ΔPA: ${result.formattedPriceChangePercentage}%`,
        `%ΔQB: ${result.formattedDemandChangePercentage}%`,
        `Elasticity: ${result.formattedElasticity}`,
        'Formula: EBA = %ΔQB / %ΔPA',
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
            Measure how a change in Product A&apos;s price relates to demand for
 Product B; E = %ΔQB / %ΔPA.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CrossPriceElasticityForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <CrossPriceElasticityResults result={result} />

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
