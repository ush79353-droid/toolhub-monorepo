'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { MarginalCostForm } from './MarginalCostForm';
import { MarginalCostResults } from './MarginalCostResults';
import {
  createDefaultInput,
  type MarginalCostFieldErrors,
  type MarginalCostInput,
  type MarginalCostResult,
} from './types';
import { validateMarginalCostInput } from './validation';

function inputsEqual(a: MarginalCostInput, b: MarginalCostInput): boolean {
  return (
    a.changeInTotalCost === b.changeInTotalCost &&
    a.changeInQuantity === b.changeInQuantity &&
    a.currency === b.currency &&
    a.quantityUnit === b.quantityUnit
  );
}

export function MarginalCostCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MarginalCostInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MarginalCostInput>(() => defaults);
  const [errors, setErrors] = React.useState<MarginalCostFieldErrors>({});
  const [result, setResult] = React.useState<MarginalCostResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: MarginalCostInput) => {
    const validation = validateMarginalCostInput(next);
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
    const validation = validateMarginalCostInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = Boolean(
    result &&
      (result.formattedMarginalCostPerUnit != null ||
        result.status === 'zeroQuantityChange' ||
        result.status === 'indeterminate')
  );
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `ΔTC: ${symbol}${result!.formattedChangeInTotalCost}`,
        `ΔQ: ${result!.formattedChangeInQuantity}`,
        result!.formattedMarginalCostPerUnit
          ? `MC: ${symbol}${result!.formattedMarginalCostPerUnit}`
          : 'MC: unavailable',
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
            Marginal cost = change in total cost ÷ change in quantity.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MarginalCostForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <MarginalCostResults result={result} />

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
