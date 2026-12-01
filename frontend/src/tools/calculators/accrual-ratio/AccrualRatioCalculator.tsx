'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { AccrualRatioForm } from './AccrualRatioForm';
import { AccrualRatioResults } from './AccrualRatioResults';
import {
  createDefaultInput,
  type AccrualRatioFieldErrors,
  type AccrualRatioInput,
  type AccrualRatioResult,
} from './types';
import { validateAccrualRatioInput } from './validation';

function inputsEqual(a: AccrualRatioInput, b: AccrualRatioInput): boolean {
  return (
    a.method === b.method &&
    a.beginningOperatingAssets === b.beginningOperatingAssets &&
    a.beginningOperatingLiabilities === b.beginningOperatingLiabilities &&
    a.endingOperatingAssets === b.endingOperatingAssets &&
    a.endingOperatingLiabilities === b.endingOperatingLiabilities &&
    a.netIncome === b.netIncome &&
    a.operatingCashFlow === b.operatingCashFlow &&
    a.currency === b.currency
  );
}

export function AccrualRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<AccrualRatioInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<AccrualRatioInput>(() => defaults);
  const [errors, setErrors] = React.useState<AccrualRatioFieldErrors>({});
  const [result, setResult] = React.useState<AccrualRatioResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: AccrualRatioInput) => {
    const validation = validateAccrualRatioInput(next);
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
    const validation = validateAccrualRatioInput(fresh);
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
        `Method: ${
          result.method === 'balanceSheet'
            ? 'Balance sheet accrual ratio'
            : 'Cash flow accrual ratio'
        }`,
        `Beginning NOA: ${symbol}${result.formattedBeginningNOA}`,
        `Ending NOA: ${symbol}${result.formattedEndingNOA}`,
        `Average NOA: ${symbol}${result.formattedAverageNOA}`,
        result.formattedAccrualRatioPercent !== null
          ? `Accrual ratio: ${result.formattedAccrualRatioPercent}%`
          : 'Accrual ratio: unavailable',
        'Contextual analysis tool; not automatic proof of earnings quality.',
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
            Measure balance-sheet or cash-flow accruals relative to average net
            operating assets.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AccrualRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <AccrualRatioResults result={result} />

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
