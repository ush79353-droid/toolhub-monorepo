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

  const apply = (next: FetalWeightPercentileInput) => {
    const validation = validateFetalWeightPercentileInput(next);
    setInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    apply(createDefaultInput());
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
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Hadlock EFW · FMF gestational-age centiles
          </p>
        </div>
        {headerActions ? (
          <div className="ml-auto flex shrink-0 items-center justify-end gap-2">
            {headerActions}
          </div>
        ) : null}
      </div>

      <div className="space-y-5 p-4 sm:p-5">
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
