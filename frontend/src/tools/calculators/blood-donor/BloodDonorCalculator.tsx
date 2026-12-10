'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BloodDonorForm } from './BloodDonorForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type BloodDonorFieldErrors,
  type BloodDonorInput,
  type BloodDonorResult,
} from './types';
import { formatResultSummary } from './calculation';
import { validateBloodDonorInput } from './validation';

export function BloodDonorCalculator({
  metadata,
  className = '',
  presentation = 'default',
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<BloodDonorFieldErrors>({});
  const [result, setResult] = React.useState<BloodDonorResult | null>(() =>
    validateBloodDonorInput(initial).result,
  );

  const apply = (next: BloodDonorInput) => {
    const v = validateBloodDonorInput(next);
    setInput(next);
    setErrors(v.errors);
    setResult(v.result);
  };

  const dirty = !inputsEqual(input, baseline);

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result && input.bloodType
      ? formatResultSummary(metadata.title, input, result, pageUrl)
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
          ABO/Rh donor and recipient compatibility.
        </p>
      </div>
      <div className="p-4 sm:p-5">
        <BloodDonorForm input={input} errors={errors} result={result} onChange={apply} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          copyText={summary}
          shareText={summary}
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