'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { LifoInventoryForm } from './LifoInventoryForm';
import { LifoInventoryResults } from './LifoInventoryResults';
import {
  createDefaultInput,
  type LifoInventoryFieldErrors,
  type LifoInventoryInput,
  type LifoInventoryResult,
} from './types';
import { validateLifoInventoryInput } from './validation';

function inputsEqual(a: LifoInventoryInput, b: LifoInventoryInput): boolean {
  return (
    a.batch1Price === b.batch1Price &&
    a.batch1Qty === b.batch1Qty &&
    a.batch2Price === b.batch2Price &&
    a.batch2Qty === b.batch2Qty &&
    a.unitsSold === b.unitsSold &&
    a.sellingPrice === b.sellingPrice &&
    a.currency === b.currency
  );
}

export function LifoInventoryCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<LifoInventoryInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<LifoInventoryInput>(() => defaults);
  const [errors, setErrors] = React.useState<LifoInventoryFieldErrors>({});
  const [result, setResult] = React.useState<LifoInventoryResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: LifoInventoryInput) => {
    const validation = validateLifoInventoryInput(next);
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
    const validation = validateLifoInventoryInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = Boolean(result);
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `LIFO COGS: ${symbol}${result!.formattedLifoCogs}`,
        `Ending inventory: ${symbol}${result!.formattedEndingInventory}`,
        `Revenue: ${symbol}${result!.formattedRevenue}`,
        `Gross profit: ${symbol}${result!.formattedGrossProfit}`,
        result!.formattedGrossProfitMargin
          ? `Gross margin: ${result!.formattedGrossProfitMargin}%`
          : null,
        'Method: Last In, First Out',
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
 Last In, First Out; newest purchase costs enter COGS first.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LifoInventoryForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <LifoInventoryResults result={result} />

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
