'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { ProductivityForm } from './ProductivityForm';
import { ProductivityResults } from './ProductivityResults';
import {
  createDefaultInput,
  type ProductivityFieldErrors,
  type ProductivityInput,
  type ProductivityResult,
} from './types';
import { validateProductivityInput } from './validation';

function inputsEqual(a: ProductivityInput, b: ProductivityInput): boolean {
  return (
    a.revenue === b.revenue &&
    a.numberOfEmployees === b.numberOfEmployees &&
    a.workingHours === b.workingHours &&
    a.workingHoursUnit === b.workingHoursUnit &&
    a.currency === b.currency
  );
}

export function ProductivityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<ProductivityInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<ProductivityInput>(() => defaults);
  const [errors, setErrors] = React.useState<ProductivityFieldErrors>({});
  const [result, setResult] = React.useState<ProductivityResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: ProductivityInput) => {
    const validation = validateProductivityInput(next);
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
    const validation = validateProductivityInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = Boolean(
    result &&
      (result.formattedRevenuePerEmployee != null ||
        result.formattedRevenuePerWorkingHour != null)
  );
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Revenue: ${symbol}${result!.formattedRevenue}`,
        result!.formattedRevenuePerEmployee
          ? `Per employee: ${symbol}${result!.formattedRevenuePerEmployee}`
          : 'Per employee: unavailable',
        result!.formattedRevenuePerWorkingHour
          ? `Per hour: ${symbol}${result!.formattedRevenuePerWorkingHour}/hour`
          : 'Per hour: unavailable',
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
            Revenue per employee and per working hour.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ProductivityForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <ProductivityResults result={result} />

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
