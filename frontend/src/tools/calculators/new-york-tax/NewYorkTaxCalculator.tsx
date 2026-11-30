'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { NewYorkTaxForm } from './NewYorkTaxForm';
import {
  createDefaultInput,
  inputsEqual,
  type NewYorkTaxFieldErrors,
  type NewYorkTaxInput,
  type NewYorkTaxResult,
} from './types';
import { validateNewYorkTaxInput } from './validation';

export function NewYorkTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateNewYorkTaxInput(defaults);
  const [baseline, setBaseline] = React.useState<NewYorkTaxInput>(() => defaults);
  const [input, setInput] = React.useState<NewYorkTaxInput>(() => defaults);
  const [errors, setErrors] = React.useState<NewYorkTaxFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<NewYorkTaxResult | null>(
    () => (initial.isValid ? initial.result : null)
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: NewYorkTaxInput) => {
    const validation = validateNewYorkTaxInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateNewYorkTaxInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Tax year: ${result.taxYear}`,
        `NYC resident: ${result.nycResident ? 'Yes' : 'No'}`,
        `Annualized AGI: $${result.formattedAnnualAgi}`,
        `Federal income tax: $${result.formattedFederalIncomeTax}`,
        `NY State income tax: $${result.formattedNewYorkStateTax}`,
        `NYC income tax: $${result.formattedNycIncomeTax}`,
        `Total income taxes: $${result.formattedTotalIncomeTax}`,
        `Effective rate: ${result.formattedEffectiveTaxRate}%`,
        `Tax per pay period: $${result.formattedTotalTaxPerPayPeriod}`,
        `Take-home / period: $${result.formattedTakeHomePerPayPeriod}`,
        result.summaryText,
        ...result.disclosures,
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
            New York federal, State, and NYC income tax estimate from AGI. Fixed USD.
 Educational only; not a filing substitute. No FICA.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NewYorkTaxForm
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