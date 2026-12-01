'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { NetIncomeForm } from './NetIncomeForm';
import { NetIncomeResults } from './NetIncomeResults';
import {
  createDefaultInput,
  type NetIncomeFieldErrors,
  type NetIncomeInput,
  type NetIncomeResult,
} from './types';
import { validateNetIncomeInput } from './validation';

function inputsEqual(a: NetIncomeInput, b: NetIncomeInput): boolean {
  return (
    a.revenue === b.revenue &&
    a.costOfSales === b.costOfSales &&
    a.operatingExpenses === b.operatingExpenses &&
    a.interest === b.interest &&
    a.taxRate === b.taxRate &&
    a.currency === b.currency
  );
}

export function NetIncomeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<NetIncomeInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<NetIncomeInput>(() => defaults);
  const [errors, setErrors] = React.useState<NetIncomeFieldErrors>({});
  const [result, setResult] = React.useState<NetIncomeResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: NetIncomeInput) => {
    const validation = validateNetIncomeInput(next);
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
    const validation = validateNetIncomeInput(fresh);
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
        `Revenue: ${symbol}${result!.formattedRevenue}`,
        `EBT: ${symbol}${result!.formattedEarningsBeforeTax}`,
        `Taxes: ${symbol}${result!.formattedTotalTaxes}`,
        `Net income: ${symbol}${result!.formattedNetIncomeAfterTaxes}`,
        result!.formattedNetProfitMargin
          ? `Net margin: ${result!.formattedNetProfitMargin}`
          : null,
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
            Simplified income statement through net income after taxes.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NetIncomeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <NetIncomeResults result={result} />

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
