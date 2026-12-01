'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CvdRiskForm } from './CvdRiskForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type CvdRiskInput,
} from './types';
import { validateCvdRiskInput } from './validation';

export function CvdRiskCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CvdRiskInput>(() => initial);
  const [input, setInput] = React.useState<CvdRiskInput>(() => initial);
  const [errors, setErrors] = React.useState(
    () => validateCvdRiskInput(initial).errors
  );
  const [result, setResult] = React.useState(
    () => validateCvdRiskInput(initial).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: CvdRiskInput) => {
    const validation = validateCvdRiskInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateCvdRiskInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    const validation = validateCvdRiskInput(empty);
    setInput(empty);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('?')[0]
      : '/tools/' + metadata.slug;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    'Educational Framingham 10-year general CVD risk — not medical advice.',
    pageUrl,
  ].join('\n');

  return (
    <div className={`space-y-4 ${className}`}>
      {!isEmbed && headerActions ? (
        <div className="flex justify-end">{headerActions}</div>
      ) : null}

      <CvdRiskForm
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
  );
}
