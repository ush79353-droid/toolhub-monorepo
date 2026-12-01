'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { FinanceChargeForm } from './FinanceChargeForm';
import { FinanceChargeResults } from './FinanceChargeResults';
import {
  createDefaultInput,
  createEmptyInput,
  type FinanceChargeFieldErrors,
  type FinanceChargeInput,
  type FinanceChargeResult,
} from './types';
import { validateFinanceChargeInput } from './validation';

function inputsEqual(a: FinanceChargeInput, b: FinanceChargeInput): boolean {
  return (
    a.balance === b.balance &&
    a.apr === b.apr &&
    a.method === b.method &&
    a.billingCycleDays === b.billingCycleDays &&
    a.termLength === b.termLength &&
    a.termUnit === b.termUnit &&
    a.currency === b.currency &&
    a.showDailyBreakdown === b.showDailyBreakdown
  );
}

export function FinanceChargeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FinanceChargeInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<FinanceChargeInput>(() => defaults);
  const [errors, setErrors] = React.useState<FinanceChargeFieldErrors>({});
  const [result, setResult] = React.useState<FinanceChargeResult | null>(() =>
    validateFinanceChargeInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: FinanceChargeInput) => {
    const validation = validateFinanceChargeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateFinanceChargeInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = result != null;
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Current balance: ${symbol}${result!.formattedBalance}`,
        `APR: ${input.apr}%`,
        `Method: ${result!.method === 'billing-cycle' ? 'Billing cycle' : 'Given term'}`,
        `Days: ${result!.calculationDays}`,
        `Daily interest: ${symbol}${result!.formattedDailyCharge}`,
        `Finance charge: ${symbol}${result!.formattedFinanceCharge}`,
        `Total balance: ${symbol}${result!.formattedTotal}`,
        'Simple interest · 365-day year · constant balance.',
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
            Estimate finance charges from balance, APR, and days.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FinanceChargeForm
          input={input}
          errors={errors}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <FinanceChargeResults result={result} />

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
