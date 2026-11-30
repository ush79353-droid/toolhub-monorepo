'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { BlendedRateForm } from './BlendedRateForm';
import { BlendedRateResults } from './BlendedRateResults';
import {
  createDefaultInput,
  createEmptyInput,
  type BlendedRateFieldErrors,
  type BlendedRateInput,
  type BlendedRateResult,
} from './types';
import { validateBlendedRateInput } from './validation';

function inputsEqual(a: BlendedRateInput, b: BlendedRateInput): boolean {
  if (a.currency !== b.currency || a.entries.length !== b.entries.length) {
    return false;
  }
  return a.entries.every(
    (e, i) =>
      e.id === b.entries[i]?.id &&
      e.balance === b.entries[i]?.balance &&
      e.rate === b.entries[i]?.rate
  );
}

export function BlendedRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BlendedRateInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<BlendedRateInput>(() => defaults);
  const [errors, setErrors] = React.useState<BlendedRateFieldErrors>({});
  const [result, setResult] = React.useState<BlendedRateResult | null>(() =>
    validateBlendedRateInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: BlendedRateInput) => {
    const validation = validateBlendedRateInput(next);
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
    const validation = validateBlendedRateInput(fresh);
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
        `Blended rate: ${result!.formattedBlendedRate}%`,
        `Total balance: ${symbol}${result!.formattedTotalBalance}`,
        `Loans: ${result!.includedLoans}`,
        `Est. annual interest: ${symbol}${result!.formattedAnnualInterest}`,
        'R = Σ(B×R) / Σ(B) (balance-weighted).',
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
            Weighted-average interest rate across multiple balances.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BlendedRateForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <BlendedRateResults result={result} />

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
