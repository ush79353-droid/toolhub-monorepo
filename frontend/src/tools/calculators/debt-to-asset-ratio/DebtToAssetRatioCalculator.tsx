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
import { DebtToAssetRatioForm } from './DebtToAssetRatioForm';
import {
  createDefaultInput,
  type DebtToAssetRatioFieldErrors,
  type DebtToAssetRatioInput,
  type DebtToAssetRatioResult,
} from './types';
import { validateDebtToAssetRatioInput } from './validation';

const FX_NOTE =
  'Long-term debt, short-term debt, total debt, and total assets each have their own currency. Debts normalize into the total-assets currency before the ratio. Changing a currency converts that amount so the debt-to-assets ratio stays the same. The ratio percentage is never converted.';

function inputsEqual(a: DebtToAssetRatioInput, b: DebtToAssetRatioInput): boolean {
  return (
    a.longTermDebt === b.longTermDebt &&
    a.longTermDebtCurrency === b.longTermDebtCurrency &&
    a.shortTermDebt === b.shortTermDebt &&
    a.shortTermDebtCurrency === b.shortTermDebtCurrency &&
    a.totalDebtCurrency === b.totalDebtCurrency &&
    a.totalAssets === b.totalAssets &&
    a.totalAssetsCurrency === b.totalAssetsCurrency
  );
}

export function DebtToAssetRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateDebtToAssetRatioInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<DebtToAssetRatioInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<DebtToAssetRatioInput>(() => defaults);
  const [errors, setErrors] = React.useState<DebtToAssetRatioFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<DebtToAssetRatioResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: DebtToAssetRatioInput) => {
    setInput(next);
    const validation = validateDebtToAssetRatioInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateDebtToAssetRatioInput(fresh, rates);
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
        `Long-term debt: ${getCurrencySymbol(input.longTermDebtCurrency)}${input.longTermDebt}`,
        `Short-term debt: ${getCurrencySymbol(input.shortTermDebtCurrency)}${input.shortTermDebt}`,
        `Total debt: ${getCurrencySymbol(result.totalDebtCurrency)}${result.formattedTotalDebt}`,
        `Total assets: ${getCurrencySymbol(input.totalAssetsCurrency)}${input.totalAssets}`,
        `Debt to assets ratio: ${result.formattedRatioPercent}%`,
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DebtToAssetRatioForm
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
