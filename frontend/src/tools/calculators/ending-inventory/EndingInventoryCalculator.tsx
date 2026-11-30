'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { EndingInventoryForm } from './EndingInventoryForm';
import { EndingInventoryResults } from './EndingInventoryResults';
import {
  createDefaultInput,
  type EndingInventoryFieldErrors,
  type EndingInventoryInput,
  type EndingInventoryResult,
} from './types';
import { validateEndingInventoryInput } from './validation';

function inputsEqual(
  a: EndingInventoryInput,
  b: EndingInventoryInput
): boolean {
  return (
    a.cogsKnown === b.cogsKnown &&
    a.startingInventory === b.startingInventory &&
    a.netPurchases === b.netPurchases &&
    a.costOfGoodsSold === b.costOfGoodsSold &&
    a.inventoryTurnover === b.inventoryTurnover &&
    a.currency === b.currency
  );
}

export function EndingInventoryCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<EndingInventoryInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<EndingInventoryInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<EndingInventoryFieldErrors>({});
  const [result, setResult] = React.useState<EndingInventoryResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: EndingInventoryInput) => {
    const validation = validateEndingInventoryInput(next);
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
    const validation = validateEndingInventoryInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable =
    result &&
    (result.status === 'valid' || result.status === 'zeroAverageInventory');
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `COGS known: ${input.cogsKnown === 'yes' ? 'Yes' : 'No'}`,
        `Starting inventory: ${symbol}${result.formattedStartingInventory}`,
        `Net purchases: ${symbol}${result.formattedNetPurchases}`,
        `COGS: ${symbol}${result.formattedCostOfGoodsSold}`,
        `Ending inventory: ${symbol}${result.formattedEndingInventory}`,
        result.formattedInventoryTurnover
          ? `Inventory turnover: ${result.formattedInventoryTurnover} times`
          : null,
        'Formula: Ending = Starting + Net purchases − COGS',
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
            Ending inventory = Starting inventory + Net purchases − COGS, with
            inventory turnover.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EndingInventoryForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <EndingInventoryResults result={result} />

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
