'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { DsoForm } from './DsoForm';
import { DsoResults } from './DsoResults';
import {
  createDefaultInput,
  type DsoFieldErrors,
  type DsoInput,
  type DsoResult,
} from './types';
import { validateDsoInput } from './validation';

function inputsEqual(a: DsoInput, b: DsoInput): boolean {
  return (
    a.averageReceivablesMode === b.averageReceivablesMode &&
    a.beginningAccountsReceivable === b.beginningAccountsReceivable &&
    a.endingAccountsReceivable === b.endingAccountsReceivable &&
    a.manualAverageReceivables === b.manualAverageReceivables &&
    a.salesBasis === b.salesBasis &&
    a.sales === b.sales &&
    a.accountingPeriodDays === b.accountingPeriodDays &&
    a.currency === b.currency
  );
}

export function DsoCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DsoInput>(() => defaults);
  const [input, setInput] = React.useState<DsoInput>(() => defaults);
  const [errors, setErrors] = React.useState<DsoFieldErrors>({});
  const [result, setResult] = React.useState<DsoResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: DsoInput) => {
    const validation = validateDsoInput(next);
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
    const validation = validateDsoInput(fresh);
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
        `Average AR: ${symbol}${result.formattedAverageAccountsReceivable}`,
        `${result.salesBasis === 'netCreditSales' ? 'Net credit sales' : 'Total sales'}: ${symbol}${result.formattedActiveSales}`,
        `Period: ${result.formattedAccountingPeriodDays} days`,
        result.formattedAccountsReceivableTurnover !== null
          ? `AR turnover: ${result.formattedAccountsReceivableTurnover}× / period`
          : null,
        `DSO: ${result.formattedDaysSalesOutstanding} days`,
        'Formula: DSO = (Average AR / Sales) × T',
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
 Estimate how many days you take to collect receivables; DSO =
            (Average AR / Sales) × days.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DsoForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <DsoResults result={result} />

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
