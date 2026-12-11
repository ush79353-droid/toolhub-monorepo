'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { VaDisabilityForm } from './VaDisabilityForm';
import {
  createDefaultInput,
  hasVaDisabilityChanges,
  type VaDisabilityFieldErrors,
  type VaDisabilityInput,
  type VaDisabilityResult,
} from './types';
import { validateVaDisabilityInput } from './validation';

export function VaDisabilityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<VaDisabilityInput>(() => createDefaultInput());
  const [errors, setErrors] = React.useState<VaDisabilityFieldErrors>({});
  const [result, setResult] = React.useState<VaDisabilityResult | null>(null);

  const run = (next: VaDisabilityInput) => {
    const validation = validateVaDisabilityInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  React.useEffect(() => {
    run(createDefaultInput());
  }, []);

  const reset = () => {
    const next = createDefaultInput();
    setInput(next);
    run(next);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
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
          <p className="text-xs font-normal text-muted-foreground">
            Combined rating and 2026 VA compensation estimate
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <VaDisabilityForm
          input={input}
          errors={errors}
          result={result}
          onChange={(next) => {
            setInput(next);
            run(next);
          }}
          onCalculate={() => run(input)}
          onReload={reset}
          onClear={() => {
            if (hasVaDisabilityChanges(input) && !window.confirm('Reset the VA disability calculator?')) {
              return;
            }
            reset();
          }}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : `/tools/${metadata.slug}`
          }
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          onClear={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}