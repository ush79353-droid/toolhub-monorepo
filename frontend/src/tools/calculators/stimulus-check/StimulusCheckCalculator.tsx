'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { StimulusCheckForm } from './StimulusCheckForm';
import {
  createDefaultInput,
  type StimulusCheckFieldErrors,
  type StimulusCheckInput,
  type StimulusCheckResult,
} from './types';
import { validateStimulusCheckInput } from './validation';

function inputsEqual(a: StimulusCheckInput, b: StimulusCheckInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

const FILING_LABEL: Record<StimulusCheckInput['filingStatus'], string> = {
  single: 'Single',
  married: 'Married',
  head_of_household: 'Head of household',
};

export function StimulusCheckCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateStimulusCheckInput(defaults);
  const [baseline, setBaseline] = React.useState<StimulusCheckInput>(() => defaults);
  const [input, setInput] = React.useState<StimulusCheckInput>(() => defaults);
  const [errors, setErrors] = React.useState<StimulusCheckFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<StimulusCheckResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: StimulusCheckInput) => {
    setInput(next);
    const validation = validateStimulusCheckInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateStimulusCheckInput(fresh);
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
        'Historical EIP1 estimate (CARES Act / I.R.C. §6428); not a current benefit.',
        `Filed 2019 taxes: ${input.filed2019Taxes === 'yes' ? 'Yes' : 'No'}`,
        `Filing status: ${FILING_LABEL[input.filingStatus]}`,
        `Kids (qualifying children under 17): ${input.kids}`,
        `2019 AGI: $${input.agi}`,
        `Estimated historical payment: $${result.formattedPayment}`,
        'EIP1 payments are closed; do not treat this as a claimable 2026 benefit.',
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
            Fixed USD · historical first stimulus (CARES / EIP1)
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <StimulusCheckForm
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
