'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { DenverHivRiskScoreForm } from './DenverHivRiskScoreForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type DenverHivRiskScoreFieldErrors,
  type DenverHivRiskScoreInput,
  type DenverHivRiskScoreResult,
} from './types';
import { validateDenverHivRiskScoreInput } from './validation';

export function DenverHivRiskScoreCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateDenverHivRiskScoreInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<DenverHivRiskScoreFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<DenverHivRiskScoreResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: DenverHivRiskScoreInput) => {
    const validation = validateDenverHivRiskScoreInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateDenverHivRiskScoreInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateDenverHivRiskScoreInput(fresh);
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
    'Denver HIV Risk Score Calculator',
    '',
    'Educational screening score — not a diagnosis.',
  ];
  if (result) {
    summaryLines.push(
      '',
      `Score: ${result.score}`,
      `Band: ${result.riskLevel} (${result.prevalencePercent}% screening prevalence)`,
    );
  }
  summaryLines.push('', pageUrl, '', 'Omega Calculators');
  const summary = summaryLines.join('\n');

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <DenverHivRiskScoreForm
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
