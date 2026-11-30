'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CaliforniaTaxForm } from './CaliforniaTaxForm';
import {
  createDefaultInput,
  inputsEqual,
  type CaliforniaTaxFieldErrors,
  type CaliforniaTaxInput,
  type CaliforniaTaxResult,
} from './types';
import { validateCaliforniaTaxInput } from './validation';

export function CaliforniaTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateCaliforniaTaxInput(defaults);
  const [baseline, setBaseline] = React.useState<CaliforniaTaxInput>(() => defaults);
  const [input, setInput] = React.useState<CaliforniaTaxInput>(() => defaults);
  const [errors, setErrors] = React.useState<CaliforniaTaxFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<CaliforniaTaxResult | null>(
    () => (initial.isValid ? initial.result : null)
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: CaliforniaTaxInput) => {
    const validation = validateCaliforniaTaxInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCaliforniaTaxInput(fresh);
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
        `California income tax: $${result.formattedCaliforniaIncomeTax}`,
        `Payroll taxes: $${result.formattedPayrollTaxes}`,
        `Total income + payroll: $${result.formattedTotalIncomeAndPayrollTax}`,
        `Take-home / period: $${result.formattedTakeHomePerPayPeriod}`,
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
            California income, federal, payroll, and property tax estimate. Fixed
 USD. Educational only; not a filing substitute.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CaliforniaTaxForm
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
