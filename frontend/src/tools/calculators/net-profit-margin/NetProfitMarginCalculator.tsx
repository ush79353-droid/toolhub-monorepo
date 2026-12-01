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
import { NetProfitMarginForm } from './NetProfitMarginForm';
import {
  createDefaultInput,
  type NetProfitMarginFieldErrors,
  type NetProfitMarginInput,
  type NetProfitMarginResult,
} from './types';
import { validateNetProfitMarginInput } from './validation';

const FX_NOTE =
  'Net profit and total revenues each have their own currency. Net profit normalizes into the revenues currency before dividing. Changing a money currency converts that amount so the margin percent stays the same.';

function inputsEqual(a: NetProfitMarginInput, b: NetProfitMarginInput): boolean {
  return (
    a.netProfit === b.netProfit &&
    a.netProfitCurrency === b.netProfitCurrency &&
    a.totalRevenues === b.totalRevenues &&
    a.totalRevenuesCurrency === b.totalRevenuesCurrency
  );
}

export function NetProfitMarginCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateNetProfitMarginInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<NetProfitMarginInput>(() => defaults);
  const [input, setInput] = React.useState<NetProfitMarginInput>(() => defaults);
  const [errors, setErrors] = React.useState<NetProfitMarginFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<NetProfitMarginResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  // Re-validate when the FX snapshot becomes available or refreshes.
  React.useEffect(() => {
    const validation = validateNetProfitMarginInput(input, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional rates-driven revalidate
  }, [rates]);

  const apply = (next: NetProfitMarginInput) => {
    setInput(next);
    const validation = validateNetProfitMarginInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateNetProfitMarginInput(fresh, rates);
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
        netProfitLabel: `${getCurrencySymbol(input.netProfitCurrency)}${input.netProfit}`,
        totalRevenuesLabel: `${getCurrencySymbol(input.totalRevenuesCurrency)}${input.totalRevenues}`,
        marginPercent: result.formattedMarginPercent,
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
        <NetProfitMarginForm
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
