'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { DpoForm } from './DpoForm';
import { DpoResults } from './DpoResults';
import {
  createDefaultInput,
  type DpoFieldErrors,
  type DpoInput,
  type DpoResult,
} from './types';
import { validateDpoInput } from './validation';

function inputsEqual(a: DpoInput, b: DpoInput): boolean {
  return (
    a.averageApSource === b.averageApSource &&
    a.beginningAccountsPayable === b.beginningAccountsPayable &&
    a.endingAccountsPayable === b.endingAccountsPayable &&
    a.manualAverageAp === b.manualAverageAp &&
    a.purchasesSource === b.purchasesSource &&
    a.beginningInventory === b.beginningInventory &&
    a.endingInventory === b.endingInventory &&
    a.costOfGoodsSold === b.costOfGoodsSold &&
    a.manualPurchases === b.manualPurchases &&
    a.accountingPeriodDays === b.accountingPeriodDays &&
    a.currency === b.currency
  );
}

export function DpoCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DpoInput>(() => defaults);
  const [input, setInput] = React.useState<DpoInput>(() => defaults);
  const [errors, setErrors] = React.useState<DpoFieldErrors>({});
  const [result, setResult] = React.useState<DpoResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: DpoInput) => {
    const validation = validateDpoInput(next);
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
    const validation = validateDpoInput(fresh);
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
        `Average AP: ${symbol}${result.formattedAverageAccountsPayable}`,
        `Purchases: ${symbol}${result.formattedPurchases}`,
        `Period: ${result.formattedAccountingPeriodDays} days`,
        result.formattedAccountsPayableTurnover !== null
          ? `AP turnover: ${result.formattedAccountsPayableTurnover}× / period`
          : null,
        `DPO: ${result.formattedDaysPayableOutstanding} days`,
        'Formula: DPO = (Average AP / Purchases) × T',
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
 Estimate how many days you take to pay suppliers; DPO = (Average AP
            / Purchases) × days.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DpoForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <DpoResults result={result} />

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
