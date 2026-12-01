'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { NoiForm } from './NoiForm';
import { NoiResults } from './NoiResults';
import {
  createDefaultInput,
  type NoiFieldErrors,
  type NoiInput,
  type NoiResult,
} from './types';
import { validateNoiInput } from './validation';

function inputsEqual(a: NoiInput, b: NoiInput): boolean {
  return (
    a.area === b.area &&
    a.areaUnit === b.areaUnit &&
    a.rentalRatePerArea === b.rentalRatePerArea &&
    a.rentalPeriod === b.rentalPeriod &&
    a.otherIncome === b.otherIncome &&
    a.occupancyRate === b.occupancyRate &&
    a.expenseMode === b.expenseMode &&
    a.manualOperatingExpenses === b.manualOperatingExpenses &&
    a.propertyTaxes === b.propertyTaxes &&
    a.insurance === b.insurance &&
    a.managementFees === b.managementFees &&
    a.maintenance === b.maintenance &&
    a.utilities === b.utilities &&
    a.cleaningAndLandscaping === b.cleaningAndLandscaping &&
    a.administrativeExpenses === b.administrativeExpenses &&
    a.otherOperatingExpenses === b.otherOperatingExpenses &&
    a.currency === b.currency
  );
}

export function NetOperatingIncomeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<NoiInput>(() => defaults);
  const [input, setInput] = React.useState<NoiInput>(() => defaults);
  const [errors, setErrors] = React.useState<NoiFieldErrors>({});
  const [result, setResult] = React.useState<NoiResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: NoiInput) => {
    const validation = validateNoiInput(next);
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
    const validation = validateNoiInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const summary =
    result && result.formattedNoi
      ? [
          `${metadata.title} | Omega Calculators`,
          `Net operating income: ${symbol}${result.formattedNoi} ${result.currency}`,
          `Effective gross income: ${symbol}${result.formattedEffectiveGrossIncome} ${result.currency}`,
          `Operating expenses: ${symbol}${result.formattedOperatingExpenses} ${result.currency}`,
          `Potential gross income: ${symbol}${result.formattedPotentialGrossIncome} ${result.currency}`,
          `Vacancy loss: ${symbol}${result.formattedVacancyLoss} ${result.currency}`,
          result.formattedExpenseRatio !== null
            ? `Operating expense ratio: ${result.formattedExpenseRatio}%`
            : null,
          result.formattedNoiMargin !== null
            ? `NOI margin: ${result.formattedNoiMargin}%`
            : null,
          'Formula: NOI = Effective Gross Income − Operating Expenses',
          'Vacancy applies to rental income only. Debt service is excluded.',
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
            Estimate annual net operating income from rentable area, occupancy,
 and operating expenses; debt service excluded.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NoiForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <NoiResults result={result} />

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
