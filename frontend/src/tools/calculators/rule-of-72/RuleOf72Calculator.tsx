'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { RuleOf72Form } from './RuleOf72Form';
import { RuleOf72Results } from './RuleOf72Results';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type RuleOf72FieldErrors,
  type RuleOf72Input,
  type RuleOf72Result,
} from './types';
import { validateRuleOf72Input } from './validation';

function inputsEqual(a: RuleOf72Input, b: RuleOf72Input): boolean {
  return (
    a.increasePercent === b.increasePercent &&
    a.doublingTime === b.doublingTime &&
    a.lastEdited === b.lastEdited
  );
}

export function RuleOf72Calculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RuleOf72Input>(() => initial);
  const [input, setInput] = React.useState<RuleOf72Input>(() => initial);
  const [errors, setErrors] = React.useState<RuleOf72FieldErrors>({});
  const [result, setResult] = React.useState<RuleOf72Result | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: RuleOf72Input) => {
    const validation = validateRuleOf72Input(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        'Rule of 72 Calculator',
        '',
        `Increase: ${result!.formattedIncrease}% /period`,
        `Doubling time (approx): ${result!.formattedDoublingTime} periods`,
        result!.formattedExactDoublingTime
          ? `Exact compound doubling: ${result!.formattedExactDoublingTime} periods`
          : null,
        '',
        result!.formulaBreakdown,
        '',
        result!.explanation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter((line): line is string => line != null)
        .join('\n')
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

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
            Approximate doubling time with the Rule of 72.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RuleOf72Form
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />
        <RuleOf72Results result={result} />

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
