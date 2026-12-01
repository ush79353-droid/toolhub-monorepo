'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { InflationForm } from './InflationForm';
import { InflationResults } from './InflationResults';
import {
  createCustomExampleInput,
  createDefaultInput,
  createEmptyInput,
  createHistoricalExampleInput,
  type InflationFieldErrors,
  type InflationInput,
  type InflationResult,
} from './types';
import { validateInflationInput } from './validation';

function inputsEqual(a: InflationInput, b: InflationInput): boolean {
  return (
    a.dataMode === b.dataMode &&
    a.frequency === b.frequency &&
    a.originalAmount === b.originalAmount &&
    a.referenceYear === b.referenceYear &&
    a.referenceQuarter === b.referenceQuarter &&
    a.targetYear === b.targetYear &&
    a.targetQuarter === b.targetQuarter &&
    a.annualInflationRate === b.annualInflationRate &&
    a.timePeriod === b.timePeriod &&
    a.timeUnit === b.timeUnit
  );
}

export function InflationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateInflationInput(defaults);
  const [baseline, setBaseline] = React.useState<InflationInput>(() => defaults);
  const [input, setInput] = React.useState<InflationInput>(() => defaults);
  const [errors, setErrors] = React.useState<InflationFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<InflationResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: InflationInput) => {
    const validation = validateInflationInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateInflationInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.dataMode);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        'Inflation Calculator | Omega Calculators',
        '',
        `Original Amount: ${result.formattedOriginal}`,
        result.referenceCPI != null
          ? `Reference CPI: ${result.referenceCPI}`
          : `Annual rate: ${result.formattedAnnualized}`,
        result.targetCPI != null
          ? `Target CPI: ${result.targetCPI}`
          : `Time: ${result.targetLabel}`,
        '',
        `Inflation-Adjusted Amount: ${result.formattedAdjusted}`,
        `Cumulative Inflation: ${result.formattedCumulative}`,
        `Purchasing Power Factor: ${result.formattedPurchasingPowerFactor}`,
        '',
        'Formula:',
        result.formulaBreakdown,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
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
            Historical CPI or custom inflation estimates.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <InflationForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadHistoricalExample={() => apply(createHistoricalExampleInput())}
          onLoadCustomExample={() => apply(createCustomExampleInput())}
        />
        <InflationResults result={result} />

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
