'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { RentalPropertyForm } from './RentalPropertyForm';
import { RentalPropertyResults } from './RentalPropertyResults';
import {
  createDefaultInput,
  type RentalPropertyFieldErrors,
  type RentalPropertyInput,
  type RentalPropertyResult,
} from './types';
import { validateRentalPropertyInput } from './validation';

function inputsEqual(a: RentalPropertyInput, b: RentalPropertyInput): boolean {
  return (Object.keys(a) as (keyof RentalPropertyInput)[]).every(
    (key) => a[key] === b[key]
  );
}

export function RentalPropertyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RentalPropertyInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<RentalPropertyInput>(() => defaults);
  const [errors, setErrors] = React.useState<RentalPropertyFieldErrors>({});
  const [result, setResult] = React.useState<RentalPropertyResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: RentalPropertyInput) => {
    const validation = validateRentalPropertyInput(next);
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
    const validation = validateRentalPropertyInput(fresh);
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
        `Loan payment: ${symbol}${result.formattedMonthlyMortgagePayment}/mo`,
        `NOI: ${symbol}${result.formattedNoi}`,
        `Annual cash flow: ${symbol}${result.formattedAnnualCashFlow}`,
        result.formattedCashOnCashReturn !== null
          ? `Cash-on-cash: ${result.formattedCashOnCashReturn}%`
          : null,
        result.formattedCapRate !== null
          ? `Cap rate: ${result.formattedCapRate}%`
          : null,
        result.formattedTotalRoi !== null
          ? `Holding-period ROI: ${result.formattedTotalRoi}%`
          : null,
        'Simplified pre-tax rental investment model.',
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
            Analyze purchase financing, rental income, operating expenses, cash
            flow, cap rate, cash-on-cash return, and holding-period ROI.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RentalPropertyForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <RentalPropertyResults result={result} />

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
