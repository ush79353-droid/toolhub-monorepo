'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { VariableAnnuityForm } from './VariableAnnuityForm';
import {
  createDefaultInput,
  type VariableAnnuityFieldErrors,
  type VariableAnnuityInput,
  type VariableAnnuityResult,
} from './types';
import { formatResultSummary } from './calculation';
import { validateVariableAnnuityInput } from './validation';

const FX_NOTE =
  'Starting balance, contribution, and annual income each have their own currency. Amounts are normalized into the starting-balance currency before annuity and tax math. Rates, ages, and durations are never converted.';

function inputsEqual(a: VariableAnnuityInput, b: VariableAnnuityInput): boolean {
  return (Object.keys(a) as (keyof VariableAnnuityInput)[]).every(
    (key) => a[key] === b[key]
  );
}

export function VariableAnnuityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateVariableAnnuityInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<VariableAnnuityInput>(() => defaults);
  const [input, setInput] = React.useState<VariableAnnuityInput>(() => defaults);
  const [errors, setErrors] = React.useState<VariableAnnuityFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<VariableAnnuityResult | null>(
    () => initial.result
  );

  const apply = (next: VariableAnnuityInput) => {
    setInput(next);
    const validation = validateVariableAnnuityInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateVariableAnnuityInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, input, result, pageUrl);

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
        {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <VariableAnnuityForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled={inputsEqual(input, baseline)}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
