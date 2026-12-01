'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { CashOnCashReturnForm } from './CashOnCashReturnForm';
import { CashOnCashReturnResults } from './CashOnCashReturnResults';
import {
  createDefaultInput,
  type CashOnCashFieldErrors,
  type CashOnCashInput,
  type CashOnCashResult,
} from './types';
import { validateCashOnCashInput } from './validation';

function inputsEqual(a: CashOnCashInput, b: CashOnCashInput): boolean {
  return (
    a.totalCashInvestment === b.totalCashInvestment &&
    a.grossAnnualRentalIncome === b.grossAnnualRentalIncome &&
    a.vacancyRate === b.vacancyRate &&
    a.annualOperatingExpenses === b.annualOperatingExpenses &&
    a.monthlyLoanPayment === b.monthlyLoanPayment &&
    a.currency === b.currency
  );
}

export function CashOnCashReturnCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CashOnCashInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CashOnCashInput>(() => defaults);
  const [errors, setErrors] = React.useState<CashOnCashFieldErrors>({});
  const [result, setResult] = React.useState<CashOnCashResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CashOnCashInput) => {
    const validation = validateCashOnCashInput(next);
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
    const validation = validateCashOnCashInput(fresh);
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
        result.formattedCashOnCashReturn !== null
          ? `Cash-on-cash return: ${result.formattedCashOnCashReturn}%`
          : null,
        `NOI: ${symbol}${result.formattedNoi} ${result.currency}`,
        `Annual debt service: ${symbol}${result.formattedAnnualDebtService} ${result.currency}`,
        `Annual cash flow: ${symbol}${result.formattedAnnualCashFlow} ${result.currency}`,
        'Formula: CoC = (Annual Cash Flow / Total Cash Investment) × 100',
        'Simplified pre-tax cash yield; excludes appreciation, taxes, and sale proceeds.',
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
            Measure annual pre-tax cash flow relative to cash invested after
            vacancy, expenses, and debt service.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CashOnCashReturnForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <CashOnCashReturnResults result={result} />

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
