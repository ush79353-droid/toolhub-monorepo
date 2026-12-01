'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { EbitForm } from './EbitForm';
import { EbitResults } from './EbitResults';
import {
  createDefaultInput,
  type EbitFieldErrors,
  type EbitInput,
  type EbitResult,
} from './types';
import { validateEbitInput } from './validation';

function inputsEqual(a: EbitInput, b: EbitInput): boolean {
  return (
    a.mode === b.mode &&
    a.revenue === b.revenue &&
    a.operatingExpenses === b.operatingExpenses &&
    a.ebit === b.ebit &&
    a.currency === b.currency
  );
}

export function EbitCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<EbitInput>(() => defaults);
  const [input, setInput] = React.useState<EbitInput>(() => defaults);
  const [errors, setErrors] = React.useState<EbitFieldErrors>({});
  const [result, setResult] = React.useState<EbitResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: EbitInput) => {
    const validation = validateEbitInput(next);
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
    const validation = validateEbitInput(fresh);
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
        `Revenue: ${symbol}${result.formattedRevenue}`,
        `Operating expenses: ${symbol}${result.formattedOperatingExpenses}`,
        `EBIT: ${symbol}${result.formattedEbit}`,
        result.formattedEbitMargin !== null
          ? `EBIT margin: ${result.formattedEbitMargin}%`
          : null,
        'Formula: EBIT = Revenue − Operating expenses',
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
 Calculate earnings before interest and taxes; EBIT = Revenue −
            Operating expenses.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EbitForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <EbitResults result={result} />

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
