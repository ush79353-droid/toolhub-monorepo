'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { HarrisBenedictForm } from './HarrisBenedictForm';
import {
  createDefaultInput,
  inputsEqual,
  type HarrisBenedictFieldErrors,
  type HarrisBenedictInput,
  type HarrisBenedictResult,
} from './types';
import { validateHarrisBenedictInput } from './validation';

export function HarrisBenedictCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<HarrisBenedictFieldErrors>({});
  const [result, setResult] = React.useState<HarrisBenedictResult | null>(() =>
    validateHarrisBenedictInput(initial).result,
  );

  const apply = (next: HarrisBenedictInput) => {
    const v = validateHarrisBenedictInput(next);
    setInput(next);
    setErrors(v.errors);
    setResult(v.result);
  };

  const reload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateHarrisBenedictInput(fresh).result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result?.bmrKcalPerDay != null
      ? formatResultSummary(metadata.title, input, result, pageUrl)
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
            Revised Harris–Benedict basal metabolic rate (educational).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HarrisBenedictForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={reload}
          onClear={reload}
          clearDisabled={inputsEqual(input, baseline)}
        />
      </div>
    </section>
  );
}