'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { SipLumpsumForm } from './SipLumpsumForm';
import { SipLumpsumResults } from './SipLumpsumResults';
import {
  createDefaultInput,
  createEmptyInput,
  type SipLumpsumFieldErrors,
  type SipLumpsumInput,
  type SipLumpsumResult,
} from './types';
import { validateSipLumpsumInput } from './validation';

function inputsEqual(a: SipLumpsumInput, b: SipLumpsumInput): boolean {
  return (
    a.solveFor === b.solveFor &&
    a.currency === b.currency &&
    a.initialLumpsum === b.initialLumpsum &&
    a.annualReturnPercent === b.annualReturnPercent &&
    a.termValue === b.termValue &&
    a.termUnit === b.termUnit &&
    a.startDate === b.startDate &&
    a.inflationPercent === b.inflationPercent &&
    a.compounding === b.compounding &&
    a.depositAmount === b.depositAmount &&
    a.depositFrequency === b.depositFrequency &&
    a.depositTiming === b.depositTiming &&
    a.targetFinalBalance === b.targetFinalBalance
  );
}

export function SipLumpsumCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<SipLumpsumInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<SipLumpsumInput>(() => defaults);
  const [errors, setErrors] = React.useState<SipLumpsumFieldErrors>({});
  const [result, setResult] = React.useState<SipLumpsumResult | null>(() =>
    validateSipLumpsumInput(defaults).result
  );
  const [mainOpen, setMainOpen] = React.useState(true);
  const [sipOpen, setSipOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);

  const apply = (next: SipLumpsumInput) => {
    const validation = validateSipLumpsumInput(next);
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
    const validation = validateSipLumpsumInput(fresh);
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
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        result!.summaryMessage,
        `Opening: ${result!.formattedOpeningBalance}`,
        `Final: ${result!.formattedFinalBalance}`,
        `${result!.periodicInOutLabel}: ${result!.formattedPeriodicDeposit}`,
        `Total in/out: ${result!.formattedTotalDeposits}`,
        `Total return: ${result!.formattedTotalReturn}`,
        `Transactions: ${result!.numberOfTransactions}`,
        `End of term: ${result!.endDateLabel}`,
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
            SIP deposits plus lumpsum compound growth.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SipLumpsumForm
          input={input}
          errors={errors}
          result={result}
          mainOpen={mainOpen}
          sipOpen={sipOpen}
          onMainOpenChange={setMainOpen}
          onSipOpenChange={setSipOpen}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <SipLumpsumResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && result == null}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
