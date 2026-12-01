'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { WorkingCapitalTurnoverRatioForm } from './WorkingCapitalTurnoverRatioForm';
import { WorkingCapitalTurnoverRatioResults } from './WorkingCapitalTurnoverRatioResults';
import {
  createDefaultInput,
  createEmptyInput,
  type WorkingCapitalTurnoverRatioFieldErrors,
  type WorkingCapitalTurnoverRatioInput,
  type WorkingCapitalTurnoverRatioResult,
} from './types';
import { validateWorkingCapitalTurnoverRatioInput } from './validation';

function inputsEqual(
  a: WorkingCapitalTurnoverRatioInput,
  b: WorkingCapitalTurnoverRatioInput
): boolean {
  return (
    a.openingCurrentAssets === b.openingCurrentAssets &&
    a.closingCurrentAssets === b.closingCurrentAssets &&
    a.openingCurrentLiabilities === b.openingCurrentLiabilities &&
    a.closingCurrentLiabilities === b.closingCurrentLiabilities &&
    a.revenue === b.revenue &&
    a.currency === b.currency
  );
}

export function WorkingCapitalTurnoverRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] =
    React.useState<WorkingCapitalTurnoverRatioInput>(() => defaults);
  const [input, setInput] = React.useState<WorkingCapitalTurnoverRatioInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<WorkingCapitalTurnoverRatioFieldErrors>({});
  const [result, setResult] =
    React.useState<WorkingCapitalTurnoverRatioResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: WorkingCapitalTurnoverRatioInput) => {
    const validation = validateWorkingCapitalTurnoverRatioInput(next);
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
    const validation = validateWorkingCapitalTurnoverRatioInput(fresh);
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
  const shareable =
    result != null &&
    result.formattedWorkingCapitalTurnover != null &&
    result.status !== 'zeroAverageWc';
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Average CA: ${symbol}${result!.formattedAverageCurrentAssets}`,
        `Average CL: ${symbol}${result!.formattedAverageCurrentLiabilities}`,
        `Average WC: ${symbol}${result!.formattedAverageWorkingCapital}`,
        `Revenue: ${symbol}${result!.formattedRevenue}`,
        `Working capital turnover: ${result!.formattedWorkingCapitalTurnover}x`,
        'Formula: WCT = Revenue / (Average CA − Average CL)',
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
            WCT = Revenue ÷ (Average CA − Average CL).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WorkingCapitalTurnoverRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <WorkingCapitalTurnoverRatioResults result={result} />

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
