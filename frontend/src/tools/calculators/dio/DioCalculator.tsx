'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { DioForm } from './DioForm';
import { DioResults } from './DioResults';
import {
  createDefaultInput,
  type DioFieldErrors,
  type DioInput,
  type DioResult,
} from './types';
import { validateDioInput } from './validation';

function inputsEqual(a: DioInput, b: DioInput): boolean {
  return (
    a.averageInventoryMode === b.averageInventoryMode &&
    a.startingInventory === b.startingInventory &&
    a.endingInventory === b.endingInventory &&
    a.manualAverageInventory === b.manualAverageInventory &&
    a.costOfGoodsSold === b.costOfGoodsSold &&
    a.accountingPeriodDays === b.accountingPeriodDays &&
    a.currency === b.currency
  );
}

export function DioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DioInput>(() => defaults);
  const [input, setInput] = React.useState<DioInput>(() => defaults);
  const [errors, setErrors] = React.useState<DioFieldErrors>({});
  const [result, setResult] = React.useState<DioResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: DioInput) => {
    const validation = validateDioInput(next);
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
    const validation = validateDioInput(fresh);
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
        `Average inventory: ${symbol}${result.formattedAverageInventory}`,
        `COGS: ${symbol}${result.formattedCostOfGoodsSold}`,
        `Period: ${result.formattedAccountingPeriodDays} days`,
        result.formattedInventoryTurnover !== null
          ? `Inventory turnover: ${result.formattedInventoryTurnover}× / period`
          : null,
        `DIO: ${result.formattedDaysInventoryOutstanding} days`,
        'Formula: DIO = (Average inventory / COGS) × T',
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
 Estimate how many days inventory stays on hand; DIO = (Average
            inventory / COGS) × days.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <DioResults result={result} />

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
