'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { PriceElasticityOfSupplyForm } from './PriceElasticityOfSupplyForm';
import { PriceElasticityOfSupplyResults } from './PriceElasticityOfSupplyResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type PriceElasticityOfSupplyFieldErrors,
  type PriceElasticityOfSupplyInput,
  type PriceElasticityOfSupplyResult,
} from './types';
import { validatePriceElasticityOfSupplyInput } from './validation';

function inputsEqual(
  a: PriceElasticityOfSupplyInput,
  b: PriceElasticityOfSupplyInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PriceElasticityOfSupplyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] =
    React.useState<PriceElasticityOfSupplyInput>(() => defaults);
  const [input, setInput] = React.useState<PriceElasticityOfSupplyInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<PriceElasticityOfSupplyFieldErrors>({});
  const [result, setResult] =
    React.useState<PriceElasticityOfSupplyResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PriceElasticityOfSupplyInput) => {
    const validation = validatePriceElasticityOfSupplyInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createExampleInput('standard');
    const validation = validatePriceElasticityOfSupplyInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput(input.method));
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result && result.status === 'valid'
      ? [
          'Price Elasticity of Supply Calculator | Omega Calculators',
          '',
          `Method: ${result.methodLabel}`,
          `PES: ${result.formattedPes}`,
          `Classification: ${result.classificationLabel}`,
          `Price change: ${result.formattedPercentPrice}`,
          `Quantity supplied change: ${result.formattedPercentQuantity}`,
          '',
          result.interpretation,
          '',
          typeof window !== 'undefined'
            ? window.location.href
            : '/tools/' + metadata.slug,
        ].join('\n')
      : result
        ? [
            'Price Elasticity of Supply Calculator | Omega Calculators',
            '',
            result.interpretation,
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
 Supply response to price; standard or midpoint PES.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PriceElasticityOfSupplyForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput(input.method))}
        />
        <PriceElasticityOfSupplyResults result={result} />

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
