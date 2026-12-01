'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { StimulusCheck40kForm } from './StimulusCheck40kForm';
import {
  createDefaultInput,
  type StimulusCheck40kFieldErrors,
  type StimulusCheck40kInput,
  type StimulusCheck40kResult,
} from './types';
import { validateStimulusCheck40kInput } from './validation';

function inputsEqual(a: StimulusCheck40kInput, b: StimulusCheck40kInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function filingLabel(status: StimulusCheck40kInput['filingStatus']): string {
  if (status === 'married') return 'Married';
  if (status === 'head-of-household') return 'Head of household';
  return 'Single';
}

export function StimulusCheck40kCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateStimulusCheck40kInput(defaults);
  const [baseline, setBaseline] = React.useState<StimulusCheck40kInput>(() => defaults);
  const [input, setInput] = React.useState<StimulusCheck40kInput>(() => defaults);
  const [errors, setErrors] = React.useState<StimulusCheck40kFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<StimulusCheck40kResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: StimulusCheck40kInput) => {
    setInput(next);
    const validation = validateStimulusCheck40kInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateStimulusCheck40kInput(fresh);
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
        'Historical / hypothetical 2020 proposal estimate only; not an active benefit.',
        `Filing status: ${filingLabel(input.filingStatus)}`,
        `Dependents: ${input.dependents}`,
        `AGI: $${input.incomeAgi}`,
        `Income cap used: $${result.incomeCapUsd.toLocaleString('en-US')}`,
        `Estimated payment: $${result.formattedPayment}`,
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
            Historical 2020 proposal estimate in USD. Not an active government payment.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <StimulusCheck40kForm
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
