'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { PgE2Form } from './PgE2Form';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type PgE2Input,
} from './types';
import { validatePgE2Input } from './validation';

export function ProgesteroneToEstrogenRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PgE2Input>(() => initial);
  const [input, setInput] = React.useState<PgE2Input>(() => initial);
  const [errors, setErrors] = React.useState(
    () => validatePgE2Input(initial).errors
  );
  const [result, setResult] = React.useState(
    () => validatePgE2Input(initial).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PgE2Input) => {
    const validation = validatePgE2Input(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validatePgE2Input(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    const validation = validatePgE2Input(empty);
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

  const summary = [
    `${metadata.title} | Omega Calculators`,
    'Educational progesterone-to-estradiol (Pg/E2) ratio — not a diagnosis.',
    pageUrl,
  ].join('\n');

  return (
    <div className={`space-y-4 ${className}`}>
      {!isEmbed && headerActions ? (
        <div className="flex justify-end">{headerActions}</div>
      ) : null}

      <PgE2Form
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
        clearDisabled={!dirty && !hasResult}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
    </div>
  );
}
