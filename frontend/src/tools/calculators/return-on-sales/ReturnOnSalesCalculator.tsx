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
import { shareResultText } from './calculation';
import { ReturnOnSalesForm } from './ReturnOnSalesForm';
import {
  createDefaultInput,
  type ReturnOnSalesFieldErrors,
  type ReturnOnSalesInput,
  type ReturnOnSalesResult,
} from './types';
import { validateReturnOnSalesInput } from './validation';

const FX_NOTE =
  'Operating profit and net sales each have their own currency. Operating profit normalizes into the net-sales currency before dividing. Changing a money currency converts that amount so the ROS percent stays the same.';

function inputsEqual(a: ReturnOnSalesInput, b: ReturnOnSalesInput): boolean {
  return (
    a.operatingProfit === b.operatingProfit &&
    a.operatingProfitCurrency === b.operatingProfitCurrency &&
    a.netSales === b.netSales &&
    a.netSalesCurrency === b.netSalesCurrency
  );
}

export function ReturnOnSalesCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateReturnOnSalesInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<ReturnOnSalesInput>(() => defaults);
  const [input, setInput] = React.useState<ReturnOnSalesInput>(() => defaults);
  const [errors, setErrors] = React.useState<ReturnOnSalesFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<ReturnOnSalesResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  // Re-validate when the FX snapshot becomes available or refreshes.
  React.useEffect(() => {
    const validation = validateReturnOnSalesInput(input, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional rates-driven revalidate
  }, [rates]);

  const apply = (next: ReturnOnSalesInput) => {
    setInput(next);
    const validation = validateReturnOnSalesInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateReturnOnSalesInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? shareResultText({
        title: metadata.title,
        operatingProfitLabel: `${getCurrencySymbol(input.operatingProfitCurrency)}${input.operatingProfit}`,
        netSalesLabel: `${getCurrencySymbol(input.netSalesCurrency)}${input.netSales}`,
        rosPercent: result.formattedRosPercent,
        currencyNote,
      })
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
        <ReturnOnSalesForm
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
