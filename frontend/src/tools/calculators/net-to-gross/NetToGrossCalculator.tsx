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
import { NetToGrossForm } from './NetToGrossForm';
import {
  createDefaultInput,
  inputsEqual,
  type NetToGrossFieldErrors,
  type NetToGrossInput,
  type NetToGrossResult,
} from './types';
import { validateNetToGrossInput } from './validation';

const NET_TO_GROSS_CURRENCY_NOTE =
  'Net, gross, and tax amount use independent currencies. Amounts are normalized into the authoritative field currency before calculation. The two tax percentages are equivalent views of the same tax (not stacked) and are never FX-converted.';

export function NetToGrossCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateNetToGrossInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<NetToGrossInput>(() => defaults);
  const [input, setInput] = React.useState<NetToGrossInput>(() => defaults);
  const [errors, setErrors] = React.useState<NetToGrossFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<NetToGrossResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: NetToGrossInput) => {
    setInput(next);
    const validation = validateNetToGrossInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateNetToGrossInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const currencyNote = ratesStatus.available
    ? NET_TO_GROSS_CURRENCY_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Net: ${getCurrencySymbol(result.netCurrency)}${result.formattedNetAmount}`,
        `Tax from net: ${result.formattedRateFromNet}%`,
        `Tax from gross: ${result.formattedRateFromGross}%`,
        `Gross: ${getCurrencySymbol(result.grossCurrency)}${result.formattedGrossAmount}`,
        `Tax: ${getCurrencySymbol(result.taxCurrency)}${result.formattedTaxAmount}`,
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
            Convert net↔gross with tax as a percent of net or of gross (equivalent
            rates). Independent FX on money fields.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{currencyNote}</p>
        <NetToGrossForm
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
