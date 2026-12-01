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

  const apply = (next: BirthWeightPercentileInput) => {
    const validation = validateBirthWeightPercentileInput(next);
    setInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    apply(createDefaultInput());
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
      ? window.location.href.split('?')[0] || `/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const summary = result ? shareBirthWeightPercentileText(pageUrl) : '';
  const dirty = hasBirthWeightPercentileChanges(input);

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
            FMF gestational-age birth-weight centiles
          </p>
        </div>
        {headerActions ? (
          <div className="ml-auto flex shrink-0 items-center justify-end gap-2">
            {headerActions}
          </div>
        ) : null}
      </div>

      <div className="space-y-5 p-4 sm:p-5">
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
