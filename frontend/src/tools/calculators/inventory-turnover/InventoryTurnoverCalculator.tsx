'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { InventoryTurnoverForm } from './InventoryTurnoverForm';
import { InventoryTurnoverResults } from './InventoryTurnoverResults';
import {
  createDefaultInput,
  type InventoryTurnoverFieldErrors,
  type InventoryTurnoverInput,
  type InventoryTurnoverResult,
} from './types';
import { validateInventoryTurnoverInput } from './validation';

function inputsEqual(
  a: InventoryTurnoverInput,
  b: InventoryTurnoverInput
): boolean {
  return (
    a.costOfGoodsSold === b.costOfGoodsSold &&
    a.beginningInventory === b.beginningInventory &&
    a.endingInventory === b.endingInventory &&
    a.days === b.days &&
    a.currency === b.currency
  );
}

export function InventoryTurnoverCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<InventoryTurnoverInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<InventoryTurnoverInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<InventoryTurnoverFieldErrors>({});
  const [result, setResult] = React.useState<InventoryTurnoverResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: InventoryTurnoverInput) => {
    const validation = validateInventoryTurnoverInput(next);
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
    const validation = validateInventoryTurnoverInput(fresh);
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
    (result.formattedInventoryTurnover != null ||
      result.formattedInventoryDays != null) &&
    result.status !== 'undefinedTurnover';
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Average inventory: ${symbol}${result.formattedAverageInventory}`,
        result.formattedInventoryTurnover
          ? `Inventory turnover: ${result.formattedInventoryTurnover}×`
          : null,
        result.formattedInventoryDays
          ? `Inventory days: ${result.formattedInventoryDays} days`
          : null,
        'Formula: Turnover = COGS / Avg Inventory',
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
            Inventory turnover = COGS ÷ average inventory; inventory days from
            the period length.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <InventoryTurnoverForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <InventoryTurnoverResults result={result} />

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
