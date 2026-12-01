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
import { GstForm } from './GstForm';
import {
  createDefaultInput,
  inputsEqual,
  type GstFieldErrors,
  type GstInput,
  type GstResult,
} from './types';
import { validateGstInput } from './validation';

const GST_CURRENCY_NOTE =
  'Gross price, net price, and tax amount use independent currencies. Amounts are normalized into the last-edited price currency before calculation. The GST percent is never converted. Gross is GST-inclusive; net is GST-exclusive.';

export function GstCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateGstInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<GstInput>(() => defaults);
  const [input, setInput] = React.useState<GstInput>(() => defaults);
  const [errors, setErrors] = React.useState<GstFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<GstResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GstInput) => {
    setInput(next);
    const validation = validateGstInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateGstInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const currencyNote = ratesStatus.available
    ? GST_CURRENCY_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `GST: ${result.formattedGstPercent}%`,
        `Gross price: ${getCurrencySymbol(result.grossCurrency)}${result.formattedGrossPrice}`,
        `Net price: ${getCurrencySymbol(result.netCurrency)}${result.formattedNetPrice}`,
        `Tax amount: ${getCurrencySymbol(result.taxAmountCurrency)}${result.formattedTaxAmount}`,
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
            Add or remove GST · independent FX on money fields
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-muted-foreground">{currencyNote}</p>
        <GstForm input={input} errors={errors} result={result} onChange={apply} />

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
