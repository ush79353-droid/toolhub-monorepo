'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { WorkingCapitalForm } from './WorkingCapitalForm';
import { WorkingCapitalResults } from './WorkingCapitalResults';
import {
  createDefaultInput,
  createEmptyInput,
  type WorkingCapitalFieldErrors,
  type WorkingCapitalInput,
  type WorkingCapitalResult,
} from './types';
import { validateWorkingCapitalInput } from './validation';

function inputsEqual(a: WorkingCapitalInput, b: WorkingCapitalInput): boolean {
  return (
    a.currentAssets === b.currentAssets &&
    a.currentLiabilities === b.currentLiabilities &&
    a.revenue === b.revenue &&
    a.beginningCurrentAssets === b.beginningCurrentAssets &&
    a.beginningCurrentLiabilities === b.beginningCurrentLiabilities &&
    a.endingCurrentAssets === b.endingCurrentAssets &&
    a.endingCurrentLiabilities === b.endingCurrentLiabilities &&
    a.currency === b.currency
  );
}

export function WorkingCapitalCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<WorkingCapitalInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<WorkingCapitalInput>(() => defaults);
  const [errors, setErrors] = React.useState<WorkingCapitalFieldErrors>({});
  const [result, setResult] = React.useState<WorkingCapitalResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: WorkingCapitalInput) => {
    const validation = validateWorkingCapitalInput(next);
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
    const validation = validateWorkingCapitalInput(fresh);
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
    (result.formattedWorkingCapital != null ||
      result.formattedWorkingCapitalTurnoverRatio != null);
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        result!.formattedWorkingCapital != null
          ? `Working capital: ${symbol}${result!.formattedWorkingCapital}`
          : null,
        result!.formattedWorkingCapitalRatio != null
          ? `Working capital ratio: ${result!.formattedWorkingCapitalRatio}`
          : null,
        result!.formattedAverageWorkingCapital != null
          ? `Average WC: ${symbol}${result!.formattedAverageWorkingCapital}`
          : null,
        result!.formattedWorkingCapitalTurnoverRatio != null
          ? `WC turnover: ${result!.formattedWorkingCapitalTurnoverRatio}x`
          : null,
        'Formulas: WC = CA − CL; Ratio = CA / CL; Turnover = Revenue / Avg WC',
      ]
        .filter(Boolean)
        .join('\n')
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
            Working capital, current ratio, and optional WC turnover.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WorkingCapitalForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <WorkingCapitalResults result={result} />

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
