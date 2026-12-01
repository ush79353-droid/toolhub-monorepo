'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BidensTaxPlanForm } from './BidensTaxPlanForm';
import {
  createDefaultInput,
  type BidensTaxPlanFieldErrors,
  type BidensTaxPlanInput,
  type BidensTaxPlanResult,
} from './types';
import { validateBidensTaxPlanInput } from './validation';

function inputsEqual(a: BidensTaxPlanInput, b: BidensTaxPlanInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

const FILING_LABEL: Record<BidensTaxPlanInput['filingStatus'], string> = {
  single: 'Single',
  married: 'Married (joint)',
  head_of_household: 'Head of household',
};

export function BidensTaxPlanCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateBidensTaxPlanInput(defaults);
  const [baseline, setBaseline] = React.useState<BidensTaxPlanInput>(() => defaults);
  const [input, setInput] = React.useState<BidensTaxPlanInput>(() => defaults);
  const [errors, setErrors] = React.useState<BidensTaxPlanFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<BidensTaxPlanResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BidensTaxPlanInput) => {
    setInput(next);
    const validation = validateBidensTaxPlanInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateBidensTaxPlanInput(fresh);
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
        'Historical Biden Tax Plan Comparison (TY2022 TCJA baseline vs May 2021 American Families Plan); not current-year filing advice.',
        `Age: ${input.age.trim() === '' ? 'not provided' : input.age}`,
        `Annual AGI: $${input.agi}`,
        `Filing status: ${FILING_LABEL[input.filingStatus]}`,
        `Children under 6: ${input.childrenUnder6}`,
        `Children ages 6–17: ${input.children6to17}`,
        `Other dependents (ODC): ${input.dependents}`,
        `Income tax; TY2022 baseline: $${result.formattedBaselineTax}`,
        `Income tax; AFP proposal: $${result.formattedBidenTax}`,
        `Effective rate; baseline: ${result.formattedBaselineRate}%`,
        `Effective rate; AFP: ${result.formattedBidenRate}%`,
        'Simplified historical estimate only; excludes capital gains, NIIT, QBI, AMT, EITC, and itemized deductions.',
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
            Fixed USD · historical AFP comparison (TY2022 baseline)
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BidensTaxPlanForm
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
