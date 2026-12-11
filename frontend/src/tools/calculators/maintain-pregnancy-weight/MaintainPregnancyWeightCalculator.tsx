'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { MaintainPregnancyWeightForm } from './MaintainPregnancyWeightForm';
import { MaintainPregnancyWeightResults } from './MaintainPregnancyWeightResults';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type MaintainPregnancyWeightFieldErrors,
  type MaintainPregnancyWeightInput,
  type MaintainPregnancyWeightResult,
} from './types';
import { validateMaintainPregnancyWeightInput } from './validation';

export function MaintainPregnancyWeightCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState<MaintainPregnancyWeightInput>(() => initial);
  const [errors, setErrors] = React.useState<MaintainPregnancyWeightFieldErrors>({});
  const [result, setResult] = React.useState<MaintainPregnancyWeightResult | null>(null);

  const apply = (next: MaintainPregnancyWeightInput) => {
    const v = validateMaintainPregnancyWeightInput(next);
    setInput(next);
    setErrors(v.errors);
    setResult(v.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, input, result, pageUrl);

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
          <p className="text-xs text-muted-foreground">
            IOM educational gain ranges — not a pregnancy weight-loss plan.
          </p>
        </div>
        {headerActions}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <MaintainPregnancyWeightForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />
        <MaintainPregnancyWeightResults result={result} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled={inputsEqual(input, baseline)}
        />
      </div>
    </section>
  );
}
