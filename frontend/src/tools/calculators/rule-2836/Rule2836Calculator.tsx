'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { Rule2836Form } from './Rule2836Form';
import { Rule2836Results } from './Rule2836Results';
import {
  createDefaultInput,
  createEmptyInput,
  type Rule2836FieldErrors,
  type Rule2836Input,
  type Rule2836Result,
} from './types';
import { validateRule2836Input } from './validation';

function inputsEqual(a: Rule2836Input, b: Rule2836Input): boolean {
  return (
    a.grossMonthlyIncome === b.grossMonthlyIncome &&
    a.housingExpenseMode === b.housingExpenseMode &&
    a.combinedHousingCosts === b.combinedHousingCosts &&
    a.mortgagePrincipalAndInterest === b.mortgagePrincipalAndInterest &&
    a.propertyTaxes === b.propertyTaxes &&
    a.homeownersInsurance === b.homeownersInsurance &&
    a.hoaFees === b.hoaFees &&
    a.otherHousingExpenses === b.otherHousingExpenses &&
    a.otherMonthlyDebts === b.otherMonthlyDebts &&
    a.currency === b.currency
  );
}

export function Rule2836Calculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<Rule2836Input>(
    () => defaults
  );
  const [input, setInput] = React.useState<Rule2836Input>(() => defaults);
  const [errors, setErrors] = React.useState<Rule2836FieldErrors>({});
  const [result, setResult] = React.useState<Rule2836Result | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: Rule2836Input) => {
    const validation = validateRule2836Input(next);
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
    const validation = validateRule2836Input(fresh);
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
    (result.formattedFrontEndRatio != null ||
      result.formattedBackEndRatio != null);
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Mode: ${input.housingExpenseMode}`,
        `Currency: ${input.currency}`,
        result!.formattedFrontEndRatio != null
          ? `Front-end ratio: ${result!.formattedFrontEndRatio}%`
          : null,
        result!.formattedBackEndRatio != null
          ? `Back-end ratio: ${result!.formattedBackEndRatio}%`
          : null,
        result!.formattedMonthlyHousingCosts != null
          ? `Housing: ${symbol}${result!.formattedMonthlyHousingCosts}`
          : null,
        result!.formattedTotalMonthlyDebt != null
          ? `Total debt: ${symbol}${result!.formattedTotalMonthlyDebt}`
          : null,
        'Guidelines: front-end 28%, back-end 36% (not a loan approval).',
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
            Front-end (28%) housing and back-end (36%) debt guidelines.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <Rule2836Form
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <Rule2836Results result={result} />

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
