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
import { PrivateSavingsForm } from './PrivateSavingsForm';
import {
  createDefaultInput,
  type PrivateSavingsFieldErrors,
  type PrivateSavingsInput,
  type PrivateSavingsResult,
} from './types';
import { validatePrivateSavingsInput } from './validation';

const FX_NOTE =
  'Total income, taxes, consumption, and private savings each have their own currency. Inputs are normalized into the private-savings currency before Sp = Y − T − C. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: PrivateSavingsInput, b: PrivateSavingsInput): boolean {
  return (
    a.totalIncome === b.totalIncome &&
    a.totalIncomeCurrency === b.totalIncomeCurrency &&
    a.taxes === b.taxes &&
    a.taxesCurrency === b.taxesCurrency &&
    a.consumption === b.consumption &&
    a.consumptionCurrency === b.consumptionCurrency &&
    a.includeAdditionalParameters === b.includeAdditionalParameters &&
    a.privateSavingsCurrency === b.privateSavingsCurrency
  );
}

export function PrivateSavingsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PrivateSavingsInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PrivateSavingsInput>(() => defaults);
  const [errors, setErrors] = React.useState<PrivateSavingsFieldErrors>({});
  const [result, setResult] = React.useState<PrivateSavingsResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PrivateSavingsInput) => {
    const validation = validatePrivateSavingsInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validatePrivateSavingsInput(fresh, rates);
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
  const incomeSymbol = getCurrencySymbol(input.totalIncomeCurrency);
  const taxesSymbol = getCurrencySymbol(input.taxesCurrency);
  const consumptionSymbol = getCurrencySymbol(input.consumptionCurrency);
  const savingsSymbol = getCurrencySymbol(
    result?.currency ?? input.privateSavingsCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Total income: ${incomeSymbol}${input.totalIncome} ${input.totalIncomeCurrency}`,
        `Taxes: ${taxesSymbol}${input.taxes} ${input.taxesCurrency}`,
        `Consumption: ${consumptionSymbol}${input.consumption} ${input.consumptionCurrency}`,
        `Private savings: ${savingsSymbol}${result.formattedPrivateSavings} ${result.currency}${
          result.isDissaving ? ' (dissaving)' : ''
        }`,
        `Formula: Sp = Y − T − C`,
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
        <PrivateSavingsForm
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
