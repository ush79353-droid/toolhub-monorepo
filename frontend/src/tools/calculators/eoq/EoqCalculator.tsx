'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { EoqForm } from './EoqForm';
import { EoqResults } from './EoqResults';
import {
  INVENTORY_UNITS,
  createDefaultInput,
  type EoqFieldErrors,
  type EoqInput,
  type EoqResult,
} from './types';
import { validateEoqInput } from './validation';

function inputsEqual(a: EoqInput, b: EoqInput): boolean {
  return (
    a.yearlyDemand === b.yearlyDemand &&
    a.orderCost === b.orderCost &&
    a.annualHoldingCostPerUnit === b.annualHoldingCostPerUnit &&
    a.currency === b.currency &&
    a.inventoryUnit === b.inventoryUnit
  );
}

export function EoqCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<EoqInput>(() => defaults);
  const [input, setInput] = React.useState<EoqInput>(() => defaults);
  const [errors, setErrors] = React.useState<EoqFieldErrors>({});
  const [result, setResult] = React.useState<EoqResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: EoqInput) => {
    const validation = validateEoqInput(next);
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
    const validation = validateEoqInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const unit =
    INVENTORY_UNITS.find((u) => u.value === input.inventoryUnit)?.label ??
    'units';
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Yearly demand: ${result.formattedYearlyDemand} ${unit}`,
        `Order cost: ${symbol}${result.formattedOrderCost} per order`,
        `Holding cost: ${symbol}${result.formattedAnnualHoldingCostPerUnit} per unit per year`,
        `EOQ: ${result.formattedEconomicOrderQuantity} ${unit}`,
        `Practical EOQ: ${result.formattedPracticalOrderQuantity} ${unit}`,
        `Orders/year: ${result.formattedOrdersPerYear}`,
        `Total variable cost: ${symbol}${result.formattedTotalAnnualVariableCost}`,
        'Formula: EOQ = √(2DS / H)',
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
 Economic order quantity; EOQ = √(2 × Demand × Order cost ÷ Holding
            cost).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EoqForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <EoqResults result={result} />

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
