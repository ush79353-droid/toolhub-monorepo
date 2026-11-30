'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { VteRiskPregnancyForm } from './VteRiskPregnancyForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type VteRiskPregnancyFieldErrors,
  type VteRiskPregnancyInput,
  type VteRiskPregnancyResult,
} from './types';
import { validateVteRiskPregnancyInput } from './validation';

export function VteRiskPregnancyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<VteRiskPregnancyInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<VteRiskPregnancyInput>(() => defaults);
  const [errors, setErrors] = React.useState<VteRiskPregnancyFieldErrors>({});
  const [result, setResult] = React.useState<VteRiskPregnancyResult | null>(
    null
  );
  const [bmiDisplay, setBmiDisplay] = React.useState('—');
  const [shared, setShared] = React.useState(false);

  // Live score (screenshot has no Calculate button). Share never includes PII.
  React.useEffect(() => {
    const validation = validateVteRiskPregnancyInput(input);
    setErrors(validation.errors);
    setResult(validation.result);
    setBmiDisplay(
      validation.bmi != null && Number.isFinite(validation.bmi)
        ? validation.bmi.toFixed(1)
        : '—'
    );
  }, [input]);

  const handleChange = (next: VteRiskPregnancyInput) => {
    setInput(next);
    setShared(false);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setBmiDisplay('—');
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setBmiDisplay('—');
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  // Privacy: share score + band only — never height, weight, or factor ticks.
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Total RCOG score: ${result.totalScore}`,
        result.bandSummary,
        result.disclaimer,
        '',
        `Calculator: ${pageUrl}`,
      ].join('\n')
    : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            RCOG GTG 37a educational VTE risk-factor score (not a prescription).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <VteRiskPregnancyForm
          input={input}
          errors={errors}
          result={result}
          bmiDisplay={bmiDisplay}
          onChange={handleChange}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
