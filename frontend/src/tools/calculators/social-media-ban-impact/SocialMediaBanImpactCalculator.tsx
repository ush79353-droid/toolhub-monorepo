'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { SocialMediaBanImpactForm } from './SocialMediaBanImpactForm';
import { SocialMediaBanImpactResults } from './SocialMediaBanImpactResults';
import {
  createBlankInput,
  createEmptyInput,
  type SocialMediaBanImpactFieldErrors,
  type SocialMediaBanImpactInput,
  type SocialMediaBanImpactResult,
} from './types';
import { evaluateSocialMediaBanImpact } from './validation';

function inputsEqual(
  a: SocialMediaBanImpactInput,
  b: SocialMediaBanImpactInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function SocialMediaBanImpactCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateSocialMediaBanImpact(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<SocialMediaBanImpactFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<SocialMediaBanImpactResult | null>(
    () => initialEval.result
  );
  const [shared, setShared] = React.useState(false);

  const commit = (next: SocialMediaBanImpactInput) => {
    const evaluation = evaluateSocialMediaBanImpact(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateSocialMediaBanImpact(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setShared(false);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const summary = shareable
    ? formatResultSummary(
        result,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug
      )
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
          <h2 className="text-[15px] font-semibold text-accent">
            Social Media Ban Impact Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Screen time · reduction · optional No FX time value
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SocialMediaBanImpactForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <SocialMediaBanImpactResults result={result} />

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
