'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { CarryTradeForm } from './CarryTradeForm';
import { CarryTradeResults } from './CarryTradeResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type CarryTradeFieldErrors,
  type CarryTradeInput,
  type CarryTradeResult,
} from './types';
import { validateCarryTradeInput } from './validation';

function inputsEqual(a: CarryTradeInput, b: CarryTradeInput): boolean {
  return (
    a.initialExchangeRate === b.initialExchangeRate &&
    a.settlementExchangeRate === b.settlementExchangeRate &&
    a.days === b.days &&
    a.lendingRatePercent === b.lendingRatePercent &&
    a.borrowingRatePercent === b.borrowingRatePercent &&
    a.amountInvested === b.amountInvested &&
    a.dayCountBasis === b.dayCountBasis &&
    a.currency === b.currency
  );
}

export function CarryTradeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CarryTradeInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CarryTradeInput>(() => defaults);
  const [errors, setErrors] = React.useState<CarryTradeFieldErrors>({});
  const [result, setResult] = React.useState<CarryTradeResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CarryTradeInput) => {
    const validation = validateCarryTradeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleLoadExample = () => {
    apply(createExampleInput(input.currency));
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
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
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Initial exchange rate (S₀): ${input.initialExchangeRate}`,
        `Settlement exchange rate (S₁): ${input.settlementExchangeRate}`,
        `Days: ${input.days}`,
        `Day-count basis: ${result!.dayCountBasis}`,
        `Lending rate: ${input.lendingRatePercent}% p.a.`,
        `Borrowing rate: ${input.borrowingRatePercent}% p.a.`,
        `Amount invested: ${result!.formattedAmountInvested}`,
        '',
        `Spot rate differential: ${result!.formattedSpotRateDifferential}`,
        `Lending-period return: ${result!.formattedLendingPeriodReturn}`,
        `Borrowing-period cost: ${result!.formattedBorrowingPeriodCost}`,
        `Net interest differential: ${result!.formattedNetInterestDifferential}`,
        `Investment proceeds: ${result!.formattedInvestmentProceeds}`,
        `Borrowing repayment: ${result!.formattedBorrowingRepayment}`,
        `Estimated profit: ${result!.formattedCarryTradeProfit}`,
        `Total return: ${result!.formattedTotalReturn}`,
        `Approximate return (educational): ${result!.formattedApproximateReturn}`,
        '',
        result!.quoteConventionNote,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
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
            Estimate currency carry profit from rates and FX moves.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CarryTradeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={handleLoadExample}
        />

        <CarryTradeResults result={result} />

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
