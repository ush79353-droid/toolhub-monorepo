'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatEarlyRetirementMoney } from './calculation';
import { EarlyRetirementForm } from './EarlyRetirementForm';
import { EarlyRetirementResults } from './EarlyRetirementResults';
import {
  createDefaultInput,
  createEmptyInput,
  type EarlyRetirementFieldErrors,
  type EarlyRetirementInput,
  type EarlyRetirementResult,
} from './types';
import { validateEarlyRetirementInput } from './validation';

function inputsEqual(a: EarlyRetirementInput, b: EarlyRetirementInput): boolean {
  return (
    a.netIncome === b.netIncome &&
    a.expenses === b.expenses &&
    a.initialBalance === b.initialBalance &&
    a.returnOnInvestment === b.returnOnInvestment &&
    a.withdrawalRate === b.withdrawalRate &&
    a.durationUnit === b.durationUnit &&
    a.currency === b.currency
  );
}

export function EarlyRetirementCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<EarlyRetirementInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<EarlyRetirementInput>(() => defaults);
  const [errors, setErrors] = React.useState<EarlyRetirementFieldErrors>({});
  const [result, setResult] = React.useState<EarlyRetirementResult | null>(() =>
    validateEarlyRetirementInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: EarlyRetirementInput) => {
    const validation = validateEarlyRetirementInput(next);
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
    const validation = validateEarlyRetirementInput(fresh);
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
  const shareable = result != null && !result.unreachable;

  const money = (n: number) =>
    `${symbol}${formatEarlyRetirementMoney(n, input.currency)}`;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Net income: ${money(result!.netIncome)} / yr`,
        `Expenses: ${money(result!.expenses)} / yr`,
        `Initial balance: ${money(result!.initialBalance)}`,
        `Monthly deposit: ${result!.formattedMonthlyDeposit}`,
        `Return: ${result!.annualReturnPercent}% / yr`,
        `Withdrawal rate: ${result!.withdrawalRatePercent}%`,
        `Required balance: ${result!.formattedRequiredBalance}`,
        `Total contribution: ${result!.formattedTotalContribution}`,
        `Total interest: ${result!.formattedTotalInterest}`,
        `Duration: ${result!.formattedDuration}`,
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
            Savings capacity, required nest egg, and time to financial
            independence.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EarlyRetirementForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <EarlyRetirementResults result={result} />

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
