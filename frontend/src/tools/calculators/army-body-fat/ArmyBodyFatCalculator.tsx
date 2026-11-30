'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { ArmyBodyFatForm } from './ArmyBodyFatForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type ArmyBodyFatFieldErrors,
  type ArmyBodyFatInput,
  type ArmyBodyFatResult,
} from './types';
import { validateArmyBodyFatInput } from './validation';

export function ArmyBodyFatCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<ArmyBodyFatInput>(
    () => defaults,
  );
  const [input, setInput] = React.useState<ArmyBodyFatInput>(() => defaults);
  const [errors, setErrors] = React.useState<ArmyBodyFatFieldErrors>({});
  const [result, setResult] = React.useState<ArmyBodyFatResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const recompute = (next: ArmyBodyFatInput) => {
    setInput(next);
    const requiredBlank = next.activeDuty
      ? next.weight.trim() === '' || next.abdomen.trim() === ''
      : next.height.trim() === '' ||
        next.neck.trim() === '' ||
        next.waist.trim() === '' ||
        (next.sex === 'female' && next.hip.trim() === '');

    if (requiredBlank) {
      setErrors({});
      setResult(null);
      return;
    }

    const validation = validateArmyBodyFatInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  // Privacy: share public page URL only — never measurements or age.
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Estimate ready (${result.model === 'one_site' ? 'one-site' : 'legacy multi-site'}).`,
        result.disclaimer,
        '',
        `Calculator: ${typeof window !== 'undefined' ? `${window.location.origin}/tools/${metadata.slug}` : '/tools/' + metadata.slug}`,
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
            Army body composition tape estimate (versioned models).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ArmyBodyFatForm
          input={input}
          errors={errors}
          result={result}
          onChange={recompute}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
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
