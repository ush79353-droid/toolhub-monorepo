'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { OptionsSpreadForm } from './OptionsSpreadForm';
import {
  createDefaultInput,
  inputsEqual,
  type OptionsSpreadFieldErrors,
  type OptionsSpreadInput,
  type OptionsSpreadResult,
} from './types';
import { validateOptionsSpreadInput } from './validation';

const FX_NOTE =
  'Each money field has its own currency. Spread math runs in the target-price currency after FX normalization. Missing rates block conversion; stale rates warn but still convert. Contract count and the 100× multiplier are never converted.';

export function OptionsSpreadCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<OptionsSpreadInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<OptionsSpreadInput>(() => defaults);
  const [errors, setErrors] = React.useState<OptionsSpreadFieldErrors>({});
  const [result, setResult] = React.useState<OptionsSpreadResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: OptionsSpreadInput) => {
    setInput(next);
    const validation = validateOptionsSpreadInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : `${CURRENCY_CONVERSION_UNAVAILABLE_NOTE} ${FX_NOTE}`;
  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Strategy: ${result.strategy}`,
        `${result.netSpreadLabel}: ${result.formattedNetSpread}`,
        `Max loss: ${result.formattedMaxLoss}`,
        `Max profit: ${result.formattedMaxProfit}`,
        `Breakeven: ${result.formattedBreakeven}`,
        `Potential profit: ${result.formattedPotentialProfit}`,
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
            Bull/bear call and put vertical spreads with debit/credit metrics.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{currencyNote}</p>
        <OptionsSpreadForm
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
