'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { CashFlowToDebtRatioForm } from './CashFlowToDebtRatioForm';
import {
  createDefaultInput,
  type CashFlowToDebtRatioFieldErrors,
  type CashFlowToDebtRatioInput,
  type CashFlowToDebtRatioResult,
} from './types';
import { validateCashFlowToDebtRatioInput } from './validation';

const FX_NOTE =
  'Operating cash flow and total debt each have their own currency. Amounts normalize into the total-debt currency before dividing. Changing a currency converts that amount so the ratios stay the same. Percentages and the debt-to-cash-flow multiple are never converted.';

function inputsEqual(
  a: CashFlowToDebtRatioInput,
  b: CashFlowToDebtRatioInput
): boolean {
  return (
    a.operatingCashFlow === b.operatingCashFlow &&
    a.ocfCurrency === b.ocfCurrency &&
    a.totalDebt === b.totalDebt &&
    a.totalDebtCurrency === b.totalDebtCurrency &&
    a.debtToCashFlowOpen === b.debtToCashFlowOpen &&
    a.debtComponentsOpen === b.debtComponentsOpen &&
    a.shortTermDebt === b.shortTermDebt &&
    a.shortTermDebtCurrency === b.shortTermDebtCurrency &&
    a.longTermDebt === b.longTermDebt &&
    a.longTermDebtCurrency === b.longTermDebtCurrency
  );
}

export function CashFlowToDebtRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateCashFlowToDebtRatioInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<CashFlowToDebtRatioInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CashFlowToDebtRatioInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<CashFlowToDebtRatioFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<CashFlowToDebtRatioResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: CashFlowToDebtRatioInput) => {
    setInput(next);
    const validation = validateCashFlowToDebtRatioInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCashFlowToDebtRatioInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Operating cash flow: ${getCurrencySymbol(input.ocfCurrency)}${input.operatingCashFlow}`,
        `Total debt: ${getCurrencySymbol(result.calcCurrency)}${result.totalDebtNormalized}`,
        `Cash flow to debt: ${result.formattedCashFlowToDebtPercent}%`,
        `Debt to cash flow: ${result.formattedDebtToCashFlowRatio}x`,
        result.summaryText,
        currencyNote,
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
            Operating cash flow ÷ total debt as a percent, with optional reciprocal multiple.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-muted-foreground">{currencyNote}</p>

        <CashFlowToDebtRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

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
