'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { OlympicGamesSustainabilityForm } from './OlympicGamesSustainabilityForm';
import {
  createDefaultInput,
  createEmptyInput,
  type OlympicGamesSustainabilityFieldErrors,
  type OlympicGamesSustainabilityInput,
  type OlympicGamesSustainabilityResult,
} from './types';
import { validateOlympicGamesSustainabilityInput } from './validation';

export function OlympicGamesSustainabilityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState(() => createDefaultInput());
  const [errors, setErrors] =
    React.useState<OlympicGamesSustainabilityFieldErrors>(() =>
      validateOlympicGamesSustainabilityInput(createDefaultInput()).errors,
    );
  const [result, setResult] =
    React.useState<OlympicGamesSustainabilityResult | null>(null);

  const apply = (next: OlympicGamesSustainabilityInput) => {
    const validation = validateOlympicGamesSustainabilityInput(next);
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
        `${result.gamesName}: total ${result.totalScore}/100`,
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
            Olympic Sustainability Model scores by Games year.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <OlympicGamesSustainabilityForm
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
          onReload={() => apply(createEmptyInput())}
        />
      </div>
    </section>
  );
}
