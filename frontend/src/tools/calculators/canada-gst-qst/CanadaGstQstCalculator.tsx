'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CanadaGstQstForm } from './CanadaGstQstForm';
import { RATES_EFFECTIVE_NOTE } from './rates';
import {
  createDefaultInput,
  type CanadaGstQstFieldErrors,
  type CanadaGstQstInput,
  type CanadaGstQstResult,
} from './types';
import { validateCanadaGstQstInput } from './validation';

function inputsEqual(a: CanadaGstQstInput, b: CanadaGstQstInput): boolean {
  return a.province === b.province && a.amountBeforeTax === b.amountBeforeTax;
}

export function CanadaGstQstCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CanadaGstQstInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CanadaGstQstInput>(() => defaults);
  const [errors, setErrors] = React.useState<CanadaGstQstFieldErrors>({});
  const [result, setResult] = React.useState<CanadaGstQstResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CanadaGstQstInput) => {
    const validation = validateCanadaGstQstInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCanadaGstQstInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Province/territory: ${result.provinceName}`,
        `Amount before tax: $${result.formattedBefore} CAD`,
        ...result.taxLines.map(
          (line) =>
            `${line.label} (${line.ratePercentLabel}): $${line.formattedAmount} CAD`
        ),
        `Amount after tax: $${result.formattedAfter} CAD`,
        RATES_EFFECTIVE_NOTE,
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
            Fixed CAD · CRA GST/HST rates (on/after 2025-04-01)
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CanadaGstQstForm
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
