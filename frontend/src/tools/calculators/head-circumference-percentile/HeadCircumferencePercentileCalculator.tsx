'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { HeadCircumferencePercentileForm } from './HeadCircumferencePercentileForm';
import { HeadCircumferencePercentileResults } from './HeadCircumferencePercentileResults';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type HeadCircumferencePercentileFieldErrors,
  type HeadCircumferencePercentileInput,
  type HeadCircumferencePercentileResult,
} from './types';
import { validateHeadCircumferencePercentileInput } from './validation';

export function HeadCircumferencePercentileCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<HeadCircumferencePercentileInput>(
    () => defaults,
  );
  const [input, setInput] = React.useState<HeadCircumferencePercentileInput>(
    () => defaults,
  );
  const [errors, setErrors] = React.useState<HeadCircumferencePercentileFieldErrors>(
    {},
  );
  const [result, setResult] =
    React.useState<HeadCircumferencePercentileResult | null>(null);

  const apply = (next: HeadCircumferencePercentileInput) => {
    const validation = validateHeadCircumferencePercentileInput(next);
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
    'Educational head-circumference-for-age percentile (WHO/CDC, birth–5 years).',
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
            Head circumference-for-age · birth to 5 years
          </p>
        </div>
        {headerActions ? (
          <div className="ml-auto flex shrink-0 items-center justify-end gap-2">
            {headerActions}
          </div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HeadCircumferencePercentileForm
          input={input}
          errors={errors}
          onChange={apply}
        />
        <HeadCircumferencePercentileResults result={result} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Head Circumference Percentile Calculator | Omega Calculators"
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