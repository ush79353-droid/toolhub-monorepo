'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { DeadweightLossForm } from './DeadweightLossForm';
import { DeadweightLossResults } from './DeadweightLossResults';
import {
  createDefaultInput,
  createEmptyInput,
  type DeadweightLossFieldErrors,
  type DeadweightLossInput,
  type DeadweightLossResult,
} from './types';
import { validateDeadweightLossInput } from './validation';

function inputsEqual(a: DeadweightLossInput, b: DeadweightLossInput): boolean {
  return (
    a.mode === b.mode &&
    a.currency === b.currency &&
    a.quantityUnit === b.quantityUnit &&
    a.originalPrice === b.originalPrice &&
    a.newPrice === b.newPrice &&
    a.originalQuantity === b.originalQuantity &&
    a.newQuantity === b.newQuantity &&
    a.efficientQuantity === b.efficientQuantity &&
    a.afterTaxQuantity === b.afterTaxQuantity &&
    a.taxWedge === b.taxWedge &&
    a.demandIntercept === b.demandIntercept &&
    a.demandSlope === b.demandSlope &&
    a.supplyIntercept === b.supplyIntercept &&
    a.supplySlope === b.supplySlope &&
    a.distortedQuantity === b.distortedQuantity
  );
}

export function DeadweightLossCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DeadweightLossInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<DeadweightLossInput>(() => defaults);
  const [errors, setErrors] = React.useState<DeadweightLossFieldErrors>({});
  const [result, setResult] = React.useState<DeadweightLossResult | null>(
    () => validateDeadweightLossInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: DeadweightLossInput) => {
    const validation = validateDeadweightLossInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    apply({ ...input, currency });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateDeadweightLossInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency, input.quantityUnit);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Mode: ${result!.mode}`,
        `Deadweight loss: ${result!.formattedDeadweightLoss}`,
        result!.formattedPriceDifference
          ? `Price/wedge Δ: ${result!.formattedPriceDifference}`
          : null,
        result!.formattedQuantityDifference
          ? `Quantity Δ: ${result!.formattedQuantityDifference}`
          : null,
        result!.formattedTaxRevenue
          ? `Tax revenue: ${result!.formattedTaxRevenue}`
          : null,
        '',
        result!.formulaBreakdown,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ]
        .filter(Boolean)
        .join('\n')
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
            Estimate welfare loss from inefficient quantities.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DeadweightLossForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <DeadweightLossResults result={result} />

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
