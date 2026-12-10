'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { FishOilDosageForCatsForm } from './FishOilDosageForCatsForm';
import {
  createDefaultInput,
  createEmptyInput,
  type FishOilDosageForCatsFieldErrors,
  type FishOilDosageForCatsInput,
  type FishOilDosageForCatsResult,
} from './types';
import { validateFishOilDosageForCatsInput } from './validation';

export function FishOilDosageForCatsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = validateFishOilDosageForCatsInput(createDefaultInput());
  const [input, setInput] = React.useState(() => createDefaultInput());
  const [errors, setErrors] =
    React.useState<FishOilDosageForCatsFieldErrors>(() => initial.errors);
  const [result, setResult] =
    React.useState<FishOilDosageForCatsResult | null>(() => initial.result);

  const apply = (next: FishOilDosageForCatsInput) => {
    const validation = validateFishOilDosageForCatsInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.interpretation,
        result.disclaimer,
        pageUrl,
      ].join('\n')
    : [`${metadata.title} | Omega Calculators`, pageUrl].join('\n');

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
            Teaching dose: 40 mg fish oil omega-3s per kg.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FishOilDosageForCatsForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareText={summary}
          copyText={summary}
          onReset={() => apply(createEmptyInput())}
        />
      </div>
    </section>
  );
}
