'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BenzodiazepineConversionForm } from './BenzodiazepineConversionForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type BenzodiazepineConversionInput,
  type BenzodiazepineConversionResult,
  type BenzodiazepineFieldErrors,
} from './types';
import { formatResultSummary } from './calculation';
import { validateBenzodiazepineConversionInput } from './validation';

export function BenzodiazepineConversionCalculator({
  metadata,
  className = '',
  presentation = 'default',
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<BenzodiazepineFieldErrors>({});
  const [result, setResult] = React.useState<BenzodiazepineConversionResult | null>(() =>
    validateBenzodiazepineConversionInput(initial).result,
  );

  const apply = (next: BenzodiazepineConversionInput) => {
    const v = validateBenzodiazepineConversionInput(next);
    setInput(next);
    setErrors(v.errors);
    setResult(v.result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result && Object.keys(errors).length === 0
      ? formatResultSummary(metadata.title, result, pageUrl)
      : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
        <p className="text-xs text-muted-foreground">
          Approximate benzodiazepine dose equivalents by duration class.
        </p>
      </div>
      <div className="p-4 sm:p-5">
        <BenzodiazepineConversionForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          onReload={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          onClear={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          clearDisabled={false}
        />
</div>
    </section>
  );
}