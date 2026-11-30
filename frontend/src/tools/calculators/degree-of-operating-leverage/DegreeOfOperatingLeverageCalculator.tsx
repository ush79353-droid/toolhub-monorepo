'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { DegreeOfOperatingLeverageForm } from './DegreeOfOperatingLeverageForm';
import { DegreeOfOperatingLeverageResults } from './DegreeOfOperatingLeverageResults';
import {
  createDefaultInput,
  type DegreeOfOperatingLeverageFieldErrors,
  type DegreeOfOperatingLeverageInput,
  type DegreeOfOperatingLeverageResult,
} from './types';
import { validateDegreeOfOperatingLeverageInput } from './validation';

function inputsEqual(
  a: DegreeOfOperatingLeverageInput,
  b: DegreeOfOperatingLeverageInput
): boolean {
  return (
    a.method === b.method &&
    a.mode === b.mode &&
    a.salesChangePercentage === b.salesChangePercentage &&
    a.ebitChangePercentage === b.ebitChangePercentage &&
    a.degreeOfOperatingLeverage === b.degreeOfOperatingLeverage &&
    a.salesRevenue === b.salesRevenue &&
    a.variableCosts === b.variableCosts &&
    a.fixedOperatingCosts === b.fixedOperatingCosts &&
    a.currency === b.currency
  );
}

export function DegreeOfOperatingLeverageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] =
    React.useState<DegreeOfOperatingLeverageInput>(() => defaults);
  const [input, setInput] = React.useState<DegreeOfOperatingLeverageInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<DegreeOfOperatingLeverageFieldErrors>({});
  const [result, setResult] =
    React.useState<DegreeOfOperatingLeverageResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: DegreeOfOperatingLeverageInput) => {
    const validation = validateDegreeOfOperatingLeverageInput(next);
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
    const validation = validateDegreeOfOperatingLeverageInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Method: ${result.method === 'contributionMargin' ? 'contribution margin' : 'period-to-period'}`,
        result.formattedSalesChangePercentage !== null
          ? `Sales change: ${result.formattedSalesChangePercentage}%`
          : null,
        result.formattedEbitChangePercentage !== null
          ? `EBIT change: ${result.formattedEbitChangePercentage}%`
          : null,
        result.formattedContributionMargin !== null
          ? `Contribution margin: ${result.formattedContributionMargin}`
          : null,
        result.formattedOperatingIncome !== null
          ? `EBIT: ${result.formattedOperatingIncome}`
          : null,
        `DOL: ${result.formattedDegreeOfOperatingLeverage}`,
        result.method === 'contributionMargin'
          ? 'Formula: DOL = CM / EBIT'
          : 'Formula: DOL = %ΔEBIT / %ΔSales',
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
 Measure how sensitive EBIT is to sales changes; DOL = %ΔEBIT /
 %ΔSales, or use contribution margin ÷ EBIT.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DegreeOfOperatingLeverageForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <DegreeOfOperatingLeverageResults result={result} />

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
