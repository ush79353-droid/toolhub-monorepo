'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { Vision2020Form } from './Vision2020Form';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type Vision2020FieldErrors,
  type Vision2020Input,
  type Vision2020Result,
} from './types';
import { validateVision2020Input } from './validation';

export function Vision2020Calculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateVision2020Input(initial);
  const [baseline, setBaseline] = React.useState<Vision2020Input>(() => initial);
  const [input, setInput] = React.useState<Vision2020Input>(() => initial);
  const [errors, setErrors] = React.useState<Vision2020FieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<Vision2020Result | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: Vision2020Input) => {
    const validation = validateVision2020Input(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateVision2020Input(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateVision2020Input(fresh);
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
    '20/20 Vision Calculator for 2020',
    '',
    'Educational CONSTANCES lifestyle worksheet — not an eye exam.',
  ];
  if (result) {
    summaryLines.push(
      '',
      `${result.scoreLabel}: ${result.score}`,
      `Interpretation: ${result.interpretation}`,
    );
  }
  summaryLines.push('', pageUrl, '', 'Omega Calculators');
  const summary = summaryLines.join('\n');

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <Vision2020Form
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
