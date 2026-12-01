'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { AmericanRescuePlanStimulusForm } from './AmericanRescuePlanStimulusForm';
import {
  createDefaultInput,
  type AmericanRescuePlanStimulusFieldErrors,
  type AmericanRescuePlanStimulusInput,
  type AmericanRescuePlanStimulusResult,
} from './types';
import { validateAmericanRescuePlanStimulusInput } from './validation';

function inputsEqual(
  a: AmericanRescuePlanStimulusInput,
  b: AmericanRescuePlanStimulusInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

const FILING_LABEL: Record<AmericanRescuePlanStimulusInput['filingStatus'], string> = {
  single: 'Single',
  married: 'Married',
  head_of_household: 'Head of household',
};

export function AmericanRescuePlanStimulusCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateAmericanRescuePlanStimulusInput(defaults);
  const [baseline, setBaseline] = React.useState<AmericanRescuePlanStimulusInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<AmericanRescuePlanStimulusInput>(() => defaults);
  const [errors, setErrors] = React.useState<AmericanRescuePlanStimulusFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<AmericanRescuePlanStimulusResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: AmericanRescuePlanStimulusInput) => {
    setInput(next);
    const validation = validateAmericanRescuePlanStimulusInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateAmericanRescuePlanStimulusInput(fresh);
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
        'Historical EIP3 estimate (American Rescue Plan, March 11, 2021); not a current benefit.',
        `Filed 2019 or 2020 taxes: ${input.filed2019Or2020Taxes === 'yes' ? 'Yes' : 'No'}`,
        `Filing status: ${FILING_LABEL[input.filingStatus]}`,
        `Dependents (IRC §152, including adult dependents): ${input.dependents}`,
        `2019 or 2020 AGI: $${input.agi}`,
        `Estimated historical payment: $${result.formattedPayment}`,
        'EIP3 payments are closed; do not treat this as a claimable benefit.',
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
            Fixed USD · historical third stimulus (American Rescue Plan / EIP3)
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AmericanRescuePlanStimulusForm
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
