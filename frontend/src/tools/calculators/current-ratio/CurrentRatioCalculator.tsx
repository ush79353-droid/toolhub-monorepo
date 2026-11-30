'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { CurrentRatioForm } from './CurrentRatioForm';
import { CurrentRatioResults } from './CurrentRatioResults';
import {
  createDefaultInput,
  type CurrentRatioFieldErrors,
  type CurrentRatioInput,
  type CurrentRatioResult,
} from './types';
import { validateCurrentRatioInput } from './validation';

function inputsEqual(a: CurrentRatioInput, b: CurrentRatioInput): boolean {
  return (
    a.mode === b.mode &&
    a.currentAssets === b.currentAssets &&
    a.currentLiabilities === b.currentLiabilities &&
    a.currentRatio === b.currentRatio &&
    a.currency === b.currency
  );
}

export function CurrentRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CurrentRatioInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CurrentRatioInput>(() => defaults);
  const [errors, setErrors] = React.useState<CurrentRatioFieldErrors>({});
  const [result, setResult] = React.useState<CurrentRatioResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CurrentRatioInput) => {
    const validation = validateCurrentRatioInput(next);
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
    const validation = validateCurrentRatioInput(fresh);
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
        `Current assets: ${symbol}${result.formattedCurrentAssets}`,
        `Current liabilities: ${symbol}${result.formattedCurrentLiabilities}`,
        `Current ratio: ${result.formattedCurrentRatio} (${result.formattedCurrentRatioColon})`,
        `Working capital: ${symbol}${result.formattedWorkingCapital}`,
        'Formula: CR = CA / CL',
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
 Measure short-term liquidity coverage; current assets ÷ current
 liabilities, with working capital and optional reverse modes.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CurrentRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <CurrentRatioResults result={result} />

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
