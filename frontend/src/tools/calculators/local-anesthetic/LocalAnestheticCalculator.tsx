'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { LocalAnestheticForm } from './LocalAnestheticForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type LocalAnestheticFieldErrors,
  type LocalAnestheticInput,
  type LocalAnestheticResult,
} from './types';
import { validateLocalAnestheticInput } from './validation';

export function LocalAnestheticCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<LocalAnestheticFieldErrors>({});
  const [result, setResult] = React.useState<LocalAnestheticResult | null>(() =>
    validateLocalAnestheticInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: LocalAnestheticInput) => {
    const validation = validateLocalAnestheticInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateLocalAnestheticInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateLocalAnestheticInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'Local Anesthetic Calculator',
    '',
    'Educational plain (no epinephrine) max dose worksheet.',
    '',
    pageUrl,
    '',
    'Omega Calculators',
  ].join('\n');

  const handleCopy = async () => {
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {!isEmbed && headerActions ? (
        <div className="flex justify-end">{headerActions}</div>
      ) : null}
      <LocalAnestheticForm
        input={input}
        errors={errors}
        result={result}
        onChange={apply}
      />
            <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText="Local Anesthetic Calculator"
        copyText={summary}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
      {result ? (
        <p className="text-xs italic text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </div>
  );
}
