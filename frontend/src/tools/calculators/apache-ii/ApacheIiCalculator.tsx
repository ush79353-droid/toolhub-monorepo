'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { ApacheIiForm } from './ApacheIiForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type ApacheIiFieldErrors,
  type ApacheIiInput,
  type ApacheIiResult,
} from './types';
import { validateApacheIiInput } from './validation';

export function ApacheIiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateApacheIiInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<ApacheIiFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<ApacheIiResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: ApacheIiInput) => {
    const validation = validateApacheIiInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateApacheIiInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateApacheIiInput(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summaryLines = [
    'APACHE II Calculator',
    '',
    'Educational Knaus score — not an individual prognosis.',
  ];
  if (result) {
    summaryLines.push('', `APACHE II: ${result.total}`, result.explanation);
  }
  summaryLines.push('', pageUrl, '', 'Omega Calculators');
  const summary = summaryLines.join('\n');

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <ApacheIiForm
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
        clearDisabled={!dirty && !copied}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
    </div>
  );
}
