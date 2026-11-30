'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareBirthWeightPercentileText } from './calculation';
import { BirthWeightPercentileForm } from './BirthWeightPercentileForm';
import {
  createDefaultInput,
  createEmptyInput,
  hasBirthWeightPercentileChanges,
  type BirthWeightPercentileFieldErrors,
  type BirthWeightPercentileInput,
  type BirthWeightPercentileResult,
} from './types';
import { validateBirthWeightPercentileInput } from './validation';

export function BirthWeightPercentileCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<BirthWeightPercentileInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<BirthWeightPercentileFieldErrors>(
    {},
  );
  const [result, setResult] =
    React.useState<BirthWeightPercentileResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BirthWeightPercentileInput) => {
    const validation = validateBirthWeightPercentileInput(next);
    setInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    apply(createDefaultInput());
    setShared(false);
  };

  const handleClear = () => {
    if (hasBirthWeightPercentileChanges(input) || result) {
      const ok = window.confirm('Clear gestational age and weight?');
      if (!ok) return;
    }
    apply(createEmptyInput());
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('?')[0] ||
        `/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const summary = result ? shareBirthWeightPercentileText(pageUrl) : '';

  const dirty = hasBirthWeightPercentileChanges(input);

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <div className="space-y-5">
        <BirthWeightPercentileForm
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
