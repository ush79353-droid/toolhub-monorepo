'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { FisherEquationForm } from './FisherEquationForm';
import { FisherEquationResults } from './FisherEquationResults';
import {
  createDefaultInput,
  createEmptyInput,
  type FisherEquationFieldErrors,
  type FisherEquationInput,
  type FisherEquationResult,
} from './types';
import { validateFisherEquationInput } from './validation';

function inputsEqual(a: FisherEquationInput, b: FisherEquationInput): boolean {
  return (
    a.mode === b.mode &&
    a.nominalRate === b.nominalRate &&
    a.realRate === b.realRate &&
    a.expectedInflation === b.expectedInflation
  );
}

export function FisherEquationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FisherEquationInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<FisherEquationInput>(() => defaults);
  const [errors, setErrors] = React.useState<FisherEquationFieldErrors>({});
  const [result, setResult] = React.useState<FisherEquationResult | null>(
    () => validateFisherEquationInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: FisherEquationInput) => {
    const validation = validateFisherEquationInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateFisherEquationInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.mode);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `Fisher Equation Calculator`,
        '',
        `Nominal Interest Rate: ${result!.formattedNominal}`,
        `Expected Inflation Rate: ${result!.formattedInflation}`,
        `Exact Real Interest Rate: ${result!.formattedReal}`,
        `Approximate Real Interest Rate: ${result!.formattedApproximate}`,
        '',
        `Formula:`,
        result!.activeEquation,
        '',
        `Omega Calculators`,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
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
            Exact Fisher equation with labeled approximation.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FisherEquationForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <FisherEquationResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
