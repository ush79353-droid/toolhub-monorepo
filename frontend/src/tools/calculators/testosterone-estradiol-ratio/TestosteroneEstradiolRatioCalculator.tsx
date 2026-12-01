'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { Te2Form } from './Te2Form';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type Te2Input,
} from './types';
import { validateTe2Input } from './validation';

export function TestosteroneEstradiolRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<Te2Input>(() => initial);
  const [input, setInput] = React.useState<Te2Input>(() => initial);
  const [errors, setErrors] = React.useState(
    () => validateTe2Input(initial).errors
  );
  const [result, setResult] = React.useState(
    () => validateTe2Input(initial).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: Te2Input) => {
    const validation = validateTe2Input(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateTe2Input(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    const validation = validateTe2Input(empty);
    setInput(empty);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const hasResult = result != null;

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('?')[0]
      : '/tools/' + metadata.slug;

  return (
    <div className={`space-y-4 ${className}`}>
      {!isEmbed && headerActions ? (
        <div className="flex justify-end">{headerActions}</div>
      ) : null}

      <Te2Form input={input} errors={errors} result={result} onChange={apply} />

            <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText={metadata.title}
        copyText={pageUrl}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty && !hasResult}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
    </div>
  );
}