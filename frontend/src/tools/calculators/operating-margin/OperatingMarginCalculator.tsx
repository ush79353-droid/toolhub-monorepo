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
import { OperatingMarginForm } from './OperatingMarginForm';
import {
  createDefaultInput,
  type OperatingMarginFieldErrors,
  type OperatingMarginInput,
  type OperatingMarginResult,
} from './types';
import { validateOperatingMarginInput } from './validation';

const FX_NOTE =
  'Revenue, COGS, operating expenses, and operating income each have their own currency. Costs normalize into the revenue currency before subtracting. Changing a money currency converts that amount so the margin percent stays the same.';

function inputsEqual(a: OperatingMarginInput, b: OperatingMarginInput): boolean {
  return (
    a.revenue === b.revenue &&
    a.revenueCurrency === b.revenueCurrency &&
    a.cogs === b.cogs &&
    a.cogsCurrency === b.cogsCurrency &&
    a.operatingExpenses === b.operatingExpenses &&
    a.operatingExpensesCurrency === b.operatingExpensesCurrency &&
    a.operatingIncomeCurrency === b.operatingIncomeCurrency
  );
}

export function OperatingMarginCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateOperatingMarginInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<OperatingMarginInput>(() => defaults);
  const [input, setInput] = React.useState<OperatingMarginInput>(() => defaults);
  const [errors, setErrors] = React.useState<OperatingMarginFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<OperatingMarginResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: OperatingMarginInput) => {
    setInput(next);
    const validation = validateOperatingMarginInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateOperatingMarginInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Revenue: ${getCurrencySymbol(input.revenueCurrency)}${input.revenue}`,
        `COGS: ${getCurrencySymbol(input.cogsCurrency)}${input.cogs}`,
        `Operating expenses: ${getCurrencySymbol(input.operatingExpensesCurrency)}${input.operatingExpenses}`,
        `Operating income: ${getCurrencySymbol(result.operatingIncomeCurrency)}${result.formattedOperatingIncome}`,
        `Operating margin: ${result.formattedMarginPercent}%`,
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
        <OperatingMarginForm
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
