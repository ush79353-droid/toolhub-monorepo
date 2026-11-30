'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { OxygenationIndexForm } from './OxygenationIndexForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type OxygenationIndexFieldErrors,
  type OxygenationIndexInput,
  type OxygenationIndexResult,
} from './types';
import { validateOxygenationIndexInput } from './validation';

export function OxygenationIndexCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateOxygenationIndexInput(initial);
  const [baseline, setBaseline] = React.useState<OxygenationIndexInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<OxygenationIndexInput>(
    () => initial,
  );
  const [errors, setErrors] = React.useState<OxygenationIndexFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<OxygenationIndexResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: OxygenationIndexInput) => {
    const validation = validateOxygenationIndexInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    const validation = validateOxygenationIndexInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateOxygenationIndexInput(fresh);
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

  const summary = [
    'Oxygenation Index Calculator',
    '',
    'Educational P/F and oxygenation index worksheet.',
    'Not medical advice.',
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
    <div
      className={`rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <OxygenationIndexForm
        input={input}
        errors={errors}
        result={result}
        onChange={apply}
        onLoadExample={() => apply(createExampleInput())}
      />

            <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText={metadata.title}
        copyText={summary}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
    </div>
  );
}
