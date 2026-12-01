'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { RetirementWithdrawalForm } from './RetirementWithdrawalForm';
import { RetirementWithdrawalResults } from './RetirementWithdrawalResults';
import {
  createDefaultInput,
  createEmptyInput,
  type RetirementWithdrawalFieldErrors,
  type RetirementWithdrawalInput,
  type RetirementWithdrawalResult,
} from './types';
import { validateRetirementWithdrawalInput } from './validation';

function inputsEqual(
  a: RetirementWithdrawalInput,
  b: RetirementWithdrawalInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function RetirementWithdrawalCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RetirementWithdrawalInput>(
    () => initial
  );
  const [input, setInput] = React.useState<RetirementWithdrawalInput>(
    () => initial
  );
  const [errors, setErrors] =
    React.useState<RetirementWithdrawalFieldErrors>({});
  const [result, setResult] =
    React.useState<RetirementWithdrawalResult | null>(() =>
      validateRetirementWithdrawalInput(initial).result
    );
  const [basicOpen, setBasicOpen] = React.useState(true);
  const [advancedOpen, setAdvancedOpen] = React.useState(true);
  const [resultsOpen, setResultsOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);

  const apply = (next: RetirementWithdrawalInput) => {
    const validation = validateRetirementWithdrawalInput(next);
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
    const validation = validateRetirementWithdrawalInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setBasicOpen(true);
    setAdvancedOpen(true);
    setResultsOpen(true);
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

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Mode: ${result.mode === 'withdrawal' ? 'how much can I withdraw?' : 'how long will my money last?'}`,
        `Starting balance: ${result.formattedStartingBalance}`,
        `Interest: ${result.annualInterestRatePercent}% / yr`,
        `Withdrawal: ${result.formattedWithdrawal} / ${result.frequencyLabel.toLowerCase()}`,
        `Duration: ${result.formattedDuration}`,
        `Timing: ${result.timingPhrase} period`,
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
      <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
      {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
    </div>
      <div className="space-y-4 p-4 sm:p-5">
<RetirementWithdrawalForm
        input={input}
        errors={errors}
        result={result}
        basicOpen={basicOpen}
        advancedOpen={advancedOpen}
        onBasicOpenChange={setBasicOpen}
        onAdvancedOpenChange={setAdvancedOpen}
        onChange={apply}
        onCurrencyChange={handleCurrencyChange}
      />

      <RetirementWithdrawalResults
        result={result}
        resultsOpen={resultsOpen}
        onResultsOpenChange={setResultsOpen}
      />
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
