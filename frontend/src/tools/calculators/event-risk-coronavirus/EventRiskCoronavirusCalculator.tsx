'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { EventRiskCoronavirusForm } from './EventRiskCoronavirusForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type EventRiskCoronavirusFieldErrors,
  type EventRiskCoronavirusInput,
  type EventRiskCoronavirusResult,
} from './types';
import { validateEventRiskCoronavirusInput } from './validation';

export function EventRiskCoronavirusCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateEventRiskCoronavirusInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<EventRiskCoronavirusFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<EventRiskCoronavirusResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: EventRiskCoronavirusInput) => {
    const validation = validateEventRiskCoronavirusInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateEventRiskCoronavirusInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateEventRiskCoronavirusInput(fresh);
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
    'Event Risk Calculator - Coronavirus',
    '',
    'Historical illustration — attendance × prevalence.',
  ];
  if (result?.status === 'ok' && result.expectedInfected !== null) {
    summaryLines.push(`Expected infected attendees: ${result.expectedInfected}`);
  } else if (result?.status === 'unavailable') {
    summaryLines.push('Prevalence dataset unavailable.');
  }
  summaryLines.push('', pageUrl, '', 'Omega Calculators');
  const summary = summaryLines.join('\n');

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <EventRiskCoronavirusForm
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
