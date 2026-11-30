'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareFetalWeightPercentileText } from './calculation';
import { FetalWeightPercentileForm } from './FetalWeightPercentileForm';
import {
  createDefaultInput,
  createEmptyInput,
  hasFetalWeightPercentileChanges,
  type FetalWeightPercentileFieldErrors,
  type FetalWeightPercentileInput,
  type FetalWeightPercentileResult,
} from './types';
import { validateFetalWeightPercentileInput } from './validation';

export function FetalWeightPercentileCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<FetalWeightPercentileInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<FetalWeightPercentileFieldErrors>(
    {},
  );
  const [result, setResult] =
    React.useState<FetalWeightPercentileResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: FetalWeightPercentileInput) => {
    const validation = validateFetalWeightPercentileInput(next);
    setInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    apply(createDefaultInput());
    setShared(false);
  };

  const handleClear = () => {
    if (hasFetalWeightPercentileChanges(input) || result) {
      const ok = window.confirm('Clear fetal biometry inputs?');
      if (!ok) return;
    }
    apply(createEmptyInput());
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('?')[0] || `/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const summary = result ? shareFetalWeightPercentileText(pageUrl) : '';

  const dirty = hasFetalWeightPercentileChanges(input);

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <div className="space-y-5">
        <FetalWeightPercentileForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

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
