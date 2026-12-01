'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { CreatinineClearanceForm } from './CreatinineClearanceForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type CreatinineClearanceFieldErrors,
  type CreatinineClearanceInput,
  type CreatinineClearanceResult,
} from './types';
import { validateCreatinineClearanceInput } from './validation';

export function CreatinineClearanceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<CreatinineClearanceFieldErrors>(
    {},
  );
  const [result, setResult] =
    React.useState<CreatinineClearanceResult | null>(() =>
      validateCreatinineClearanceInput(initial).result,
    );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CreatinineClearanceInput) => {
    const validation = validateCreatinineClearanceInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateCreatinineClearanceInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateCreatinineClearanceInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'Creatinine Clearance Calculator',
    '',
    'Educational Cockcroft–Gault / timed urine CrCl worksheet.',
    'Not a diagnosis or dosing order.',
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

      <CreatinineClearanceForm
        input={input}
        errors={errors}
        result={result}
        onChange={apply}
      />

            <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText="Creatinine Clearance Calculator"
        copyText={summary}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />

      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </div>
  );
}
