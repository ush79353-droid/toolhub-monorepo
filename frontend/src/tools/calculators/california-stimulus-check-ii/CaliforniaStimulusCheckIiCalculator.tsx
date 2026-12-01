'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CaliforniaStimulusCheckIiForm } from './CaliforniaStimulusCheckIiForm';
import {
  createDefaultInput,
  type CaliforniaStimulusCheckIiFieldErrors,
  type CaliforniaStimulusCheckIiInput,
  type CaliforniaStimulusCheckIiResult,
} from './types';
import { validateCaliforniaStimulusCheckIiInput } from './validation';

function inputsEqual(
  a: CaliforniaStimulusCheckIiInput,
  b: CaliforniaStimulusCheckIiInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CaliforniaStimulusCheckIiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateCaliforniaStimulusCheckIiInput(defaults);
  const [baseline, setBaseline] = React.useState<CaliforniaStimulusCheckIiInput>(() => defaults);
  const [input, setInput] = React.useState<CaliforniaStimulusCheckIiInput>(() => defaults);
  const [errors, setErrors] = React.useState<CaliforniaStimulusCheckIiFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<CaliforniaStimulusCheckIiResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: CaliforniaStimulusCheckIiInput) => {
    setInput(next);
    const validation = validateCaliforniaStimulusCheckIiInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCaliforniaStimulusCheckIiInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `CA AGI: $${input.californiaAgi || '; '} USD`,
        `CA resident > half of 2020: ${input.californiaResident2020}`,
        `Tax file: ${input.taxFileId.toUpperCase()}`,
        `Qualified for GSS I: ${input.qualifiedGssI}`,
        `Claimed child dependent: ${input.claimedChildDependent}`,
        `Payment method: ${input.paymentMethod}`,
        `Tax filing date: ${input.taxFilingDate || '; '}`,
        result.formattedPaymentAmount
          ? `Historical estimate: ${result.formattedPaymentAmount}`
          : 'Historical estimate: no GSS II payment under these answers',
        result.eligibilitySummary,
        result.historicalTimingGuidance,
        result.programClosedNotice,
      ].join('\n')
    : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
 Historical Golden State Stimulus II estimate; fixed USD, no FX selectors.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CaliforniaStimulusCheckIiForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
