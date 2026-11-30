'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { RetainedEarningsForm } from './RetainedEarningsForm';
import { RetainedEarningsResults } from './RetainedEarningsResults';
import {
  createDefaultInput,
  type RetainedEarningsFieldErrors,
  type RetainedEarningsInput,
  type RetainedEarningsResult,
} from './types';
import { validateRetainedEarningsInput } from './validation';

function inputsEqual(
  a: RetainedEarningsInput,
  b: RetainedEarningsInput
): boolean {
  return (
    a.earnings === b.earnings &&
    a.dividendPayoutRatio === b.dividendPayoutRatio &&
    a.sharesOutstanding === b.sharesOutstanding &&
    a.currency === b.currency
  );
}

export function RetainedEarningsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RetainedEarningsInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<RetainedEarningsInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<RetainedEarningsFieldErrors>({});
  const [result, setResult] = React.useState<RetainedEarningsResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: RetainedEarningsInput) => {
    const validation = validateRetainedEarningsInput(next);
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
    const validation = validateRetainedEarningsInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = Boolean(result);
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Earnings: ${symbol}${result!.formattedEarnings}`,
        `Payout: ${result!.formattedPayoutRatio}`,
        `Dividends: ${symbol}${result!.formattedDividends}`,
        `Retained: ${symbol}${result!.formattedRetainedEarnings}`,
        result!.formattedRetainedEarningsPerShare
          ? `Per share: ${symbol}${result!.formattedRetainedEarningsPerShare}`
          : 'Per share: unavailable',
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
            Current-period retained earnings after dividends.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RetainedEarningsForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <RetainedEarningsResults result={result} />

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
