'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { TexasTaxForm } from './TexasTaxForm';
import {
  createDefaultInput,
  inputsEqual,
  type TexasTaxFieldErrors,
  type TexasTaxInput,
  type TexasTaxResult,
} from './types';
import { validateTexasTaxInput } from './validation';

export function TexasTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateTexasTaxInput(defaults);
  const [baseline, setBaseline] = React.useState<TexasTaxInput>(() => defaults);
  const [input, setInput] = React.useState<TexasTaxInput>(() => defaults);
  const [errors, setErrors] = React.useState<TexasTaxFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<TexasTaxResult | null>(
    () => (initial.isValid ? initial.result : null)
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: TexasTaxInput) => {
    const validation = validateTexasTaxInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateTexasTaxInput(fresh);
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
        `Annualized AGI: $${result.formattedAnnualAgi}`,
        `Federal income tax: $${result.formattedFederalIncomeTax}`,
        `Texas state income tax: $${result.formattedTexasStateIncomeTax}`,
        `Combined income tax: $${result.formattedCombinedIncomeTax}`,
        `Income tax / period: $${result.formattedIncomeTaxPerPayPeriod}`,
        `After income tax: $${result.formattedAfterIncomeTax}`,
        `Estimated property tax: $${result.formattedEstimatedPropertyTax}`,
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
            Texas + federal income tax and county property estimate. Fixed
 USD. FICA omitted. Educational only; not a filing substitute.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TexasTaxForm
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
