'use client';

import * as React from 'react';
import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { shareVaDisabilityText } from './calculation';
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
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  const run = (next: VaDisabilityInput) => {
    const validation = validateVaDisabilityInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
    run(createDefaultInput());
  }, []);

  const reset = () => {
    const next = createDefaultInput();
    setInput(next);
    run(next);
    setCopied(false);
    setShared(false);
  };

  const summary = result ? shareVaDisabilityText(result, input.dependents) : '';

  const handleShare = async () => {
    if (!summary) return;
    if (canShare) {
      try {
        await navigator.share({ title: metadata.title, text: summary });
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
        return;
      } catch {
        // clipboard fallback
      }
    }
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
            Combined rating and 2026 VA compensation estimate
          </p>
        </div>
        {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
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
        <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
          <Button
            type="button"
            variant="outline"
            className="h-10 gap-1.5"
            disabled={!result}
            onClick={() => void handleShare()}
          >
            <Share2 className="h-4 w-4" aria-hidden />
            {shared ? 'Shared' : copied ? 'Copied' : 'Share result'}
          </Button>
                    <CalculatorActionsBar
          toolSlug={typeof metadata !== 'undefined' ? metadata.slug : undefined}
          shareUrl={typeof window !== 'undefined' ? window.location.href : undefined}
          shareTitle={typeof metadata !== 'undefined' ? metadata.title : undefined}
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
      </div>
      </div>
    </section>
  );
}
