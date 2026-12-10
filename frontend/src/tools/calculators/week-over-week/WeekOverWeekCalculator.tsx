'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { WeekOverWeekForm } from './WeekOverWeekForm';
import {
  createDefaultInput,
  type WeekOverWeekFieldErrors,
  type WeekOverWeekInput,
  type WeekOverWeekResult,
} from './types';
import { validateWeekOverWeekInput } from './validation';

export function WeekOverWeekCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<WeekOverWeekInput>(() => createDefaultInput());
  const [errors, setErrors] = React.useState<WeekOverWeekFieldErrors>({});
  const [result, setResult] = React.useState<WeekOverWeekResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const handleChange = (next: WeekOverWeekInput) => {
    setInput(next);
    const validation = validateWeekOverWeekInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReset = () => {
    setInput(createDefaultInput());
    setErrors({});
    setResult(null);
  };

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Value in initial week: ${input.initialWeek}`,
        `Value in following week: ${input.followingWeek}`,
        `Week over week % change: ${result.formattedWowGrowth}%`,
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
            WoW % = ((following − initial) ÷ initial) × 100
          </p>
        </div>
        {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WeekOverWeekForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
        />

            <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
</div>
    </section>
  );
}
