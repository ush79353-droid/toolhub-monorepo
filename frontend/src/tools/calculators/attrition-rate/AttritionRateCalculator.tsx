'use client';

import * as React from 'react';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { ToolComponentProps } from '@/tools/types';
import { AttritionRateForm } from './AttritionRateForm';
import { AttritionRateResults } from './AttritionRateResults';
import { calculateAttritionRate, formatResultSummary } from './calculation';
import type { AttritionRateFieldErrors, AttritionRateInput, AttritionRateResult } from './types';
import { validateAttritionRateInput } from './validation';

const INITIAL_INPUT: AttritionRateInput = {
  startEmployees: '',
  endEmployees: '',
  leftEmployees: '',
};

export function AttritionRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<AttritionRateInput>(INITIAL_INPUT);
  const [errors, setErrors] = React.useState<AttritionRateFieldErrors>({});
  const [result, setResult] = React.useState<AttritionRateResult | null>(null);

  const handleInputChange = (field: keyof AttritionRateInput, value: string) => {
    const nextInput = { ...input, [field]: value };
    setInput(nextInput);

    const validation = validateAttritionRateInput(nextInput);
    setErrors(validation.errors);

    if (validation.isValid && validation.parsedValues) {
      const { start, end, left } = validation.parsedValues;
      setResult(calculateAttritionRate(start, end, left));
    } else {
      setResult(null);
    }
  };

  const handleReset = () => {
    setInput(INITIAL_INPUT);
    setErrors({});
    setResult(null);
  };

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, input, result, pageUrl);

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
          <p className="text-xs font-normal text-muted-foreground">Employee attrition rate calculation</p>
        </div>
        {headerActions ? (
          <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="p-4 sm:p-5">
        <AttritionRateForm input={input} errors={errors} result={result} onInputChange={handleInputChange} />
        <AttritionRateResults input={input} result={result} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={handleReset}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
