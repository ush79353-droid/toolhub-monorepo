'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { Cha2ds2VascForm } from './Cha2ds2VascForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type Cha2ds2VascInput,
} from './types';
import { validateCha2ds2VascInput } from './validation';

export function Cha2ds2VascCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<Cha2ds2VascInput>(() => initial);
  const [input, setInput] = React.useState<Cha2ds2VascInput>(() => initial);
  const [result, setResult] = React.useState(
    () => validateCha2ds2VascInput(initial).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: Cha2ds2VascInput) => {
    const validation = validateCha2ds2VascInput(next);
    setInput(next);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateCha2ds2VascInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    const validation = validateCha2ds2VascInput(empty);
    setInput(empty);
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
    'Educational CHA₂DS₂-VASc score — not a treatment decision.',
    pageUrl,
  ].join('\n');

  return (
    <div className={`space-y-4 ${className}`}>
      {!isEmbed && headerActions ? (
        <div className="flex justify-end">{headerActions}</div>
      ) : null}

      <Cha2ds2VascForm input={input} result={result} onChange={apply} />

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
