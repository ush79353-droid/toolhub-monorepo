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
import { GrossToNetForm } from './GrossToNetForm';
import {
  createDefaultInput,
  inputsEqual,
  type GrossToNetFieldErrors,
  type GrossToNetInput,
  type GrossToNetResult,
} from './types';
import { validateGrossToNetInput } from './validation';

const GROSS_TO_NET_CURRENCY_NOTE =
  'Gross, net, and tax amount use independent currencies. Amounts are normalized into the authoritative side currency before calculation. The tax percent is never converted. Tax is deducted as a percent of gross (not VAT-added).';

export function GrossToNetCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateGrossToNetInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<GrossToNetInput>(() => defaults);
  const [input, setInput] = React.useState<GrossToNetInput>(() => defaults);
  const [errors, setErrors] = React.useState<GrossToNetFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<GrossToNetResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: GrossToNetInput) => {
    setInput(next);
    const validation = validateGrossToNetInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateGrossToNetInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const currencyNote = ratesStatus.available
    ? GROSS_TO_NET_CURRENCY_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Mode: ${result.mode}`,
        `Tax rate: ${result.formattedTaxRatePercent}%`,
        `Gross: ${getCurrencySymbol(result.grossCurrency)}${result.formattedGrossAmount}`,
        `Net: ${getCurrencySymbol(result.netCurrency)}${result.formattedNetAmount}`,
        `Tax: ${getCurrencySymbol(result.taxAmountCurrency)}${result.formattedTaxAmount}`,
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
            Convert gross↔net with tax deducted as a percent of gross. Independent
            FX on money fields.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{currencyNote}</p>
        <GrossToNetForm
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
