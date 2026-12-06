'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { IqPercentileForm } from './IqPercentileForm';
import { IqPercentileResults } from './IqPercentileResults';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type IqPercentileFieldErrors,
  type IqPercentileInput,
  type IqPercentileResult,
} from './types';
import { validateIqPercentileInput } from './validation';

export function IqPercentileCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initialValidation = validateIqPercentileInput(defaults);
  const [baseline, setBaseline] = React.useState<IqPercentileInput>(() => defaults);
  const [input, setInput] = React.useState<IqPercentileInput>(() => defaults);
  const [errors, setErrors] = React.useState<IqPercentileFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<IqPercentileResult | null>(
    () => (initialValidation.isValid ? initialValidation.result : null),
  );

  const apply = (next: IqPercentileInput) => {
    const validation = validateIqPercentileInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateIqPercentileInput(fresh);
    setBaseline(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    result
      ? `IQ ${result.iqScore} (SD ${result.standardDeviation}) → ${result.formattedPercentile}th percentile`
      : 'Theoretical IQ-to-percentile conversion (μ = 100).',
    pageUrl,
  ].join('\n');

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            IQ score → percentile (normal model, μ = 100).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
          <IqPercentileForm input={input} errors={errors} onChange={apply} />
          <IqPercentileResults result={result} />
        </div>

        {errors.form ? (
          <p className="text-sm text-destructive" role="alert">
            {errors.form}
          </p>
        ) : null}

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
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