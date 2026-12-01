'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { SixMinuteWalkForm } from './SixMinuteWalkForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type SixMinuteWalkTestFieldErrors,
  type SixMinuteWalkTestInput,
  type SixMinuteWalkTestResult,
} from './types';
import { validateSixMinuteWalkTestInput } from './validation';

export function SixMinuteWalkTestCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<SixMinuteWalkTestFieldErrors>({});
  const [result, setResult] = React.useState<SixMinuteWalkTestResult | null>(
    null,
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: SixMinuteWalkTestInput) => {
    const v = validateSixMinuteWalkTestInput(next);
    setInput(next);
    setErrors(v.errors);
    setResult(v.result);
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
      ? window.location.href
      : '/tools/' + metadata.slug;
  const summary = result
    ? [
        metadata.title,
        '',
        'Educational predicted 6MWD (Enright–Sherrill).',
        'Entered measurements are not included in this share.',
        '',
        'Omega Calculators',
        pageUrl,
      ].join('\n')
    : '';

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
          <p className="text-xs text-muted-foreground">
            Predicted healthy 6MWD with optional percent of expected.
          </p>
        </div>
        {headerActions}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <SixMinuteWalkForm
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