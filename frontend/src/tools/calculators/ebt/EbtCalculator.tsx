'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { EbtForm } from './EbtForm';
import { EbtResults } from './EbtResults';
import {
  createDefaultInput,
  type EbtFieldErrors,
  type EbtInput,
  type EbtResult,
} from './types';
import { validateEbtInput } from './validation';

function inputsEqual(a: EbtInput, b: EbtInput): boolean {
  return (
    a.revenue === b.revenue &&
    a.costOfGoodsSold === b.costOfGoodsSold &&
    a.sellingGeneralAdministrative === b.sellingGeneralAdministrative &&
    a.depreciationAmortization === b.depreciationAmortization &&
    a.interestExpenses === b.interestExpenses &&
    a.otherIncome === b.otherIncome &&
    a.currency === b.currency
  );
}

export function EbtCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<EbtInput>(() => defaults);
  const [input, setInput] = React.useState<EbtInput>(() => defaults);
  const [errors, setErrors] = React.useState<EbtFieldErrors>({});
  const [result, setResult] = React.useState<EbtResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: EbtInput) => {
    const validation = validateEbtInput(next);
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
    const validation = validateEbtInput(fresh);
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
        `Gross profit: ${symbol}${result.formattedGrossProfit}`,
        `Operating expenses: ${symbol}${result.formattedOperatingExpenses}`,
        `Interest: ${symbol}${result.formattedInterestExpenses}`,
        `Other income: ${symbol}${result.formattedOtherIncome}`,
        `EBT: ${symbol}${result.formattedEarningsBeforeTax}`,
        result.formattedEbtMargin !== null
          ? `EBT margin: ${result.formattedEbtMargin}%`
          : null,
        'Formula: EBT = GP − OpEx − Interest + Other income',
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
 Calculate pretax earnings; EBT = Gross profit − Operating expenses −
            Interest + Other income.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EbtForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <EbtResults result={result} />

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
