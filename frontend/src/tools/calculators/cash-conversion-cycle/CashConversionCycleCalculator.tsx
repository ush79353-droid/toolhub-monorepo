'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { CashConversionCycleForm } from './CashConversionCycleForm';
import { CashConversionCycleResults } from './CashConversionCycleResults';
import {
  createDefaultInput,
  type CashConversionCycleFieldErrors,
  type CashConversionCycleInput,
  type CashConversionCycleResult,
} from './types';
import { validateCashConversionCycleInput } from './validation';

function inputsEqual(
  a: CashConversionCycleInput,
  b: CashConversionCycleInput
): boolean {
  return (
    a.period === b.period &&
    a.periodUnit === b.periodUnit &&
    a.totalRevenue === b.totalRevenue &&
    a.costOfGoodsSold === b.costOfGoodsSold &&
    a.inventoryMode === b.inventoryMode &&
    a.averageInventory === b.averageInventory &&
    a.beginningInventory === b.beginningInventory &&
    a.endingInventory === b.endingInventory &&
    a.receivablesMode === b.receivablesMode &&
    a.averageAccountsReceivable === b.averageAccountsReceivable &&
    a.beginningAccountsReceivable === b.beginningAccountsReceivable &&
    a.endingAccountsReceivable === b.endingAccountsReceivable &&
    a.payablesMode === b.payablesMode &&
    a.averageAccountsPayable === b.averageAccountsPayable &&
    a.beginningAccountsPayable === b.beginningAccountsPayable &&
    a.endingAccountsPayable === b.endingAccountsPayable &&
    a.currency === b.currency
  );
}

export function CashConversionCycleCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CashConversionCycleInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CashConversionCycleInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<CashConversionCycleFieldErrors>({});
  const [result, setResult] =
    React.useState<CashConversionCycleResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CashConversionCycleInput) => {
    const validation = validateCashConversionCycleInput(next);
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
    const validation = validateCashConversionCycleInput(fresh);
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
        `Period: ${result.formattedPeriodDays} days`,
        `DSO: ${result.formattedAccountsReceivableDays} days`,
        `DIO: ${result.formattedInventoryDays} days`,
        `DPO: ${result.formattedAccountsPayableDays} days`,
        `Operating cycle: ${result.formattedOperatingCycle} days`,
        `CCC: ${result.formattedCashConversionCycle} days`,
        `Avg inventory: ${symbol}${result.formattedAverageInventory}`,
        `Avg AR: ${symbol}${result.formattedAverageAccountsReceivable}`,
        `Avg AP: ${symbol}${result.formattedAverageAccountsPayable}`,
        'Formula: CCC = DIO + DSO − DPO',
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
            Measure how long cash stays tied up in inventory and receivables
 after supplier payment days; CCC = DIO + DSO − DPO.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CashConversionCycleForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <CashConversionCycleResults result={result} />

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
