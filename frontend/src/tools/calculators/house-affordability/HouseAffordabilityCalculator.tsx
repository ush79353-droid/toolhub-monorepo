'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { FixedBudgetForm } from './FixedBudgetForm';
import { FixedBudgetResults } from './FixedBudgetResults';
import { IncomeAffordabilityForm } from './IncomeAffordabilityForm';
import { IncomeAffordabilityResults } from './IncomeAffordabilityResults';
import { formatResultSummary } from './calculation';
import {
  createDefaultFixedBudgetInput,
  createDefaultIncomeInput,
  type FixedBudgetFieldErrors,
  type FixedBudgetInput,
  type FixedBudgetResult,
  type IncomeBasedInput,
  type IncomeBasedResult,
  type IncomeFieldErrors,
} from './types';
import {
  validateFixedBudgetInput,
  validateIncomeBasedInput,
} from './validation';

export function HouseAffordabilityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const [incomeInput, setIncomeInput] = React.useState(createDefaultIncomeInput);
  const [incomeErrors, setIncomeErrors] = React.useState<IncomeFieldErrors>({});
  const [incomeResult, setIncomeResult] =
    React.useState<IncomeBasedResult | null>(null);
  const [incomeStale, setIncomeStale] = React.useState(false);

  const [budgetInput, setBudgetInput] = React.useState(
    createDefaultFixedBudgetInput
  );
  const [budgetErrors, setBudgetErrors] =
    React.useState<FixedBudgetFieldErrors>({});
  const [budgetResult, setBudgetResult] =
    React.useState<FixedBudgetResult | null>(null);
  const [budgetStale, setBudgetStale] = React.useState(false);

  const handleIncomeChange = (next: IncomeBasedInput) => {
    setIncomeInput(next);
    if (incomeResult) setIncomeStale(true);
  };

  const handleBudgetChange = (next: FixedBudgetInput) => {
    setBudgetInput(next);
    if (budgetResult) setBudgetStale(true);
  };

  const calculateIncome = () => {
    const validation = validateIncomeBasedInput(incomeInput);
    setIncomeErrors(validation.errors);
    setIncomeResult(validation.result);
    setIncomeStale(false);
  };

  const clearIncome = () => {
    setIncomeInput(createDefaultIncomeInput());
    setIncomeErrors({});
    setIncomeResult(null);
    setIncomeStale(false);
  };

  const calculateBudget = () => {
    const validation = validateFixedBudgetInput(budgetInput);
    setBudgetErrors(validation.errors);
    setBudgetResult(validation.result);
    setBudgetStale(false);
  };

  const clearBudget = () => {
    setBudgetInput(createDefaultFixedBudgetInput());
    setBudgetErrors({});
    setBudgetResult(null);
    setBudgetStale(false);
  };

  const handleReloadAll = () => {
    clearIncome();
    clearBudget();
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const summary = formatResultSummary(
    metadata.title,
    {
      income: incomeResult
        ? { input: incomeInput, result: incomeResult }
        : undefined,
      budget: budgetResult
        ? { input: budgetInput, result: budgetResult }
        : undefined,
    },
    pageUrl,
  );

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
            Two independent estimators: income &amp; DTI, and fixed monthly
            budget.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-6 p-4 sm:p-5">
        <div className="space-y-4 rounded-xl border border-border p-3.5 sm:p-4">
          <IncomeAffordabilityForm
            input={incomeInput}
            errors={incomeErrors}
            stale={incomeStale}
            onChange={handleIncomeChange}
            onCalculate={calculateIncome}
            onClear={clearIncome}
          />
          <IncomeAffordabilityResults result={incomeResult} />
        </div>

        <div className="space-y-4 rounded-xl border border-border p-3.5 sm:p-4">
          <FixedBudgetForm
            input={budgetInput}
            errors={budgetErrors}
            stale={budgetStale}
            onChange={handleBudgetChange}
            onCalculate={calculateBudget}
            onClear={clearBudget}
          />
          <FixedBudgetResults result={budgetResult} />
        </div>

        <div className="rounded-lg border border-border bg-brand-softTeal/35 px-3 py-2.5 text-sm text-accent">
          Check out{' '}
          <a
            href="#how-to-use"
            className="font-semibold text-primary underline underline-offset-2"
          >
            how to use this calculator!
          </a>
        </div>

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReloadAll}
        />
      </div>
    </section>
  );
}