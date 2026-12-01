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
import { FreeCashFlowForm } from './FreeCashFlowForm';
import {
  createDefaultInput,
  type FreeCashFlowFieldErrors,
  type FreeCashFlowInput,
  type FreeCashFlowResult,
} from './types';
import { validateFreeCashFlowInput } from './validation';

const FX_NOTE =
  'Operating cash flow, CapEx, free cash flow, stock price, market cap, and revenue each have their own currency. Money fields are normalized into the FCF currency before formulas run. Shares outstanding and percentage results are never FX-converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: FreeCashFlowInput, b: FreeCashFlowInput): boolean {
  return (
    a.operatingCashFlow === b.operatingCashFlow &&
    a.operatingCashFlowCurrency === b.operatingCashFlowCurrency &&
    a.capex === b.capex &&
    a.capexCurrency === b.capexCurrency &&
    a.fcfCurrency === b.fcfCurrency &&
    a.sharesOutstanding === b.sharesOutstanding &&
    a.stockPrice === b.stockPrice &&
    a.stockPriceCurrency === b.stockPriceCurrency &&
    a.marketCap === b.marketCap &&
    a.marketCapCurrency === b.marketCapCurrency &&
    a.revenue === b.revenue &&
    a.revenueCurrency === b.revenueCurrency &&
    a.fcfOpen === b.fcfOpen &&
    a.perShareOpen === b.perShareOpen &&
    a.yieldOpen === b.yieldOpen &&
    a.marginOpen === b.marginOpen
  );
}

export function FreeCashFlowCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FreeCashFlowInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<FreeCashFlowInput>(() => defaults);
  const [errors, setErrors] = React.useState<FreeCashFlowFieldErrors>({});
  const [result, setResult] = React.useState<FreeCashFlowResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: FreeCashFlowInput) => {
    const validation = validateFreeCashFlowInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateFreeCashFlowInput(fresh, rates);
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
        input.operatingCashFlow.trim()
          ? `Operating cash flow: ${getCurrencySymbol(input.operatingCashFlowCurrency)}${input.operatingCashFlow} ${input.operatingCashFlowCurrency}`
          : null,
        input.capex.trim()
          ? `CapEx: ${getCurrencySymbol(input.capexCurrency)}${input.capex} ${input.capexCurrency}`
          : null,
        `Free cash flow: ${getCurrencySymbol(result.currency)}${result.formattedFcf} ${result.currency}`,
        result.formattedFcfPerShare !== null
          ? `FCF per share: ${getCurrencySymbol(result.currency)}${result.formattedFcfPerShare}`
          : null,
        result.formattedFcfYieldPercent !== null
          ? `FCF yield: ${result.formattedFcfYieldPercent}%`
          : null,
        result.formattedFcfMarginPercent !== null
          ? `FCF margin: ${result.formattedFcfMarginPercent}%`
          : null,
        currencyNote,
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
            {currencyNote}
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FreeCashFlowForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          ratesWarning={ratesStatus.warning}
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
