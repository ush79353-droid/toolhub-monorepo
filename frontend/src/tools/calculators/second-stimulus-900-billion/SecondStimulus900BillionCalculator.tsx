'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { SecondStimulus900BillionForm } from './SecondStimulus900BillionForm';
import {
  createDefaultInput,
  type SecondStimulus900BillionFieldErrors,
  type SecondStimulus900BillionInput,
  type SecondStimulus900BillionResult,
} from './types';
import { validateSecondStimulus900BillionInput } from './validation';

function inputsEqual(
  a: SecondStimulus900BillionInput,
  b: SecondStimulus900BillionInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

const FILING_LABEL: Record<SecondStimulus900BillionInput['filingStatus'], string> = {
  single: 'Single',
  married: 'Married',
  head_of_household: 'Head of household',
};

export function SecondStimulus900BillionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateSecondStimulus900BillionInput(defaults);
  const [baseline, setBaseline] = React.useState<SecondStimulus900BillionInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<SecondStimulus900BillionInput>(() => defaults);
  const [errors, setErrors] = React.useState<SecondStimulus900BillionFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<SecondStimulus900BillionResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: SecondStimulus900BillionInput) => {
    setInput(next);
    const validation = validateSecondStimulus900BillionInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateSecondStimulus900BillionInput(fresh);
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
        'Historical EIP2 estimate ($900 billion Consolidated Appropriations Act, 2021); not a current benefit.',
        `Filed 2019 taxes: ${input.filed2019Taxes === 'yes' ? 'Yes' : 'No'}`,
        `Filing status: ${FILING_LABEL[input.filingStatus]}`,
        `Kids (qualifying children under 17): ${input.kids}`,
        `2019 AGI: $${input.agi}`,
        `Estimated historical payment: $${result.formattedPayment}`,
        'EIP2 payments are closed; do not treat this as a claimable benefit.',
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
            Fixed USD · historical second stimulus ($900B bill / EIP2)
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SecondStimulus900BillionForm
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
