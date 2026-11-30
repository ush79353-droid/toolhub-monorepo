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
  const [shared, setShared] = React.useState(false);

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
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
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
      className={`space-y-4 ${className}`}
    >
      {!isEmbed && headerActions ? (
        <div className="flex justify-end">{headerActions}</div>
      ) : null}

      <WeightPercentileForm input={input} errors={errors} onChange={apply} />
      <WeightPercentileResults result={result} />

      <div className="rounded-2xl border border-border bg-white p-4 sm:p-5">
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
