'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { RetirementForm } from './RetirementForm';
import { RetirementResults } from './RetirementResults';
import {
  createDefaultInput,
  createEmptyInput,
  type RetirementFieldErrors,
  type RetirementInput,
  type RetirementResult,
} from './types';
import { validateRetirementInput } from './validation';

function inputsEqual(a: RetirementInput, b: RetirementInput): boolean {
  return (
    a.sex === b.sex &&
    a.currentAge === b.currentAge &&
    a.country === b.country &&
    a.retirementAge === b.retirementAge &&
    a.lifeExpectancy === b.lifeExpectancy &&
    a.savingsAmount === b.savingsAmount &&
    a.savingsPeriod === b.savingsPeriod &&
    a.alreadySaved === b.alreadySaved &&
    a.investmentReturn === b.investmentReturn &&
    a.governmentPension === b.governmentPension &&
    a.governmentPensionPeriod === b.governmentPensionPeriod &&
    a.costOfLiving === b.costOfLiving &&
    a.costOfLivingPeriod === b.costOfLivingPeriod &&
    a.incomeDisplayPeriod === b.incomeDisplayPeriod &&
    a.currency === b.currency
  );
}

export function RetirementCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RetirementInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<RetirementInput>(() => defaults);
  const [errors, setErrors] = React.useState<RetirementFieldErrors>({});
  const [result, setResult] = React.useState<RetirementResult | null>(() =>
    validateRetirementInput(defaults).result
  );
  const [aboutOpen, setAboutOpen] = React.useState(true);
  const [savingsOpen, setSavingsOpen] = React.useState(true);
  const [retirementOpen, setRetirementOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);

  const apply = (next: RetirementInput) => {
    const validation = validateRetirementInput(next);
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
    const validation = validateRetirementInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setAboutOpen(true);
    setSavingsOpen(true);
    setRetirementOpen(true);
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
        `Ages: ${result!.currentAge} → retire ${result!.retirementAge} → LE ${result!.lifeExpectancy}`,
        `Nest egg at retirement: ${result!.formattedTotalSavings}`,
        `Income from savings: ${result!.formattedIncomeFromSavings}`,
        `Total income: ${result!.formattedTotalIncome}`,
        `Cost of living: ${result!.formattedCostOfLiving}`,
        `Budget coverage: ${result!.budgetCoverageLabel}`,
        `Money left: ${result!.formattedMoneyLeft}`,
        '',
        result!.summaryMessage,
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
            Savings projection and retirement income vs cost of living.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RetirementForm
          input={input}
          errors={errors}
          result={result}
          aboutOpen={aboutOpen}
          savingsOpen={savingsOpen}
          retirementOpen={retirementOpen}
          onAboutOpenChange={setAboutOpen}
          onSavingsOpenChange={setSavingsOpen}
          onRetirementOpenChange={setRetirementOpen}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <RetirementResults result={result} />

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
