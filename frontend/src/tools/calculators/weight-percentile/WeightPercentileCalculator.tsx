'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { WeightPercentileForm } from './WeightPercentileForm';
import { WeightPercentileResults } from './WeightPercentileResults';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type WeightPercentileFieldErrors,
  type WeightPercentileInput,
  type WeightPercentileResult,
} from './types';
import { validateWeightPercentileInput } from './validation';

export function WeightPercentileCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<WeightPercentileInput>(
    () => defaults,
  );
  const [input, setInput] = React.useState<WeightPercentileInput>(
    () => defaults,
  );
  const [errors, setErrors] = React.useState<WeightPercentileFieldErrors>({});
  const [result, setResult] = React.useState<WeightPercentileResult | null>(
    null,
  );

  const apply = (next: WeightPercentileInput) => {
    const validation = validateWeightPercentileInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    metadata.title,
    '',
    'Educational WHO child weight-for-age percentile (0–60 months).',
    'Not medical advice.',
    '',
    pageUrl,
  ].join('\n');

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
            WHO weight-for-age · 0–60 months
          </p>
        </div>
        {headerActions ? (
          <div className="ml-auto flex shrink-0 items-center justify-end gap-2">
            {headerActions}
          </div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WeightPercentileForm input={input} errors={errors} onChange={apply} />
        <WeightPercentileResults result={result} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Weight Percentile Calculator | Omega Calculators"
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
