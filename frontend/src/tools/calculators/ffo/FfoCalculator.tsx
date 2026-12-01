'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { FfoForm } from './FfoForm';
import { FfoResults } from './FfoResults';
import {
  createDefaultInput,
  type FfoFieldErrors,
  type FfoInput,
  type FfoResult,
} from './types';
import { validateFfoInput } from './validation';

function inputsEqual(a: FfoInput, b: FfoInput): boolean {
  return (
    a.convention === b.convention &&
    a.netIncome === b.netIncome &&
    a.depreciationAmortization === b.depreciationAmortization &&
    a.gainsFromPropertySales === b.gainsFromPropertySales &&
    a.lossesFromPropertySales === b.lossesFromPropertySales &&
    a.interestIncome === b.interestIncome &&
    a.currency === b.currency
  );
}

export function FfoCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FfoInput>(() => defaults);
  const [input, setInput] = React.useState<FfoInput>(() => defaults);
  const [errors, setErrors] = React.useState<FfoFieldErrors>({});
  const [result, setResult] = React.useState<FfoResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: FfoInput) => {
    const validation = validateFfoInput(next);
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
    const validation = validateFfoInput(fresh);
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
        `Convention: ${
          result.convention === 'excludeInterestIncome'
            ? 'Adjusted (exclude interest income)'
            : 'Standard REIT FFO'
        }`,
        `Standard FFO: ${symbol}${result.formattedStandardFfo}`,
        result.formattedAdjustedFfo
          ? `Adjusted FFO: ${symbol}${result.formattedAdjustedFfo}`
          : null,
        `${result.resultLabel}: ${symbol}${result.formattedDisplayedFfo}`,
        'Formula: FFO = NI + D&A − Gains + Losses',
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
 Funds from operations; FFO = NI + D&amp;A − Gains + Losses.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FfoForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <FfoResults result={result} />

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
