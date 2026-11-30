'use client';

import * as React from 'react';
import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { CorrectedReticulocyteCountForm } from './CorrectedReticulocyteCountForm';
import {
  createEmptyInput,
  inputsEqual,
  type CorrectedReticulocyteCountFieldErrors,
  type CorrectedReticulocyteCountInput,
  type CorrectedReticulocyteCountResult,
} from './types';
import { validateCorrectedReticulocyteCountInput } from './validation';

export function CorrectedReticulocyteCountCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateCorrectedReticulocyteCountInput(initial);
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<CorrectedReticulocyteCountFieldErrors>(initialValidation.errors);
  const [result, setResult] = React.useState<CorrectedReticulocyteCountResult | null>(initialValidation.result);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const apply = (next: CorrectedReticulocyteCountInput) => {
    const validation = validateCorrectedReticulocyteCountInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const reload = () => {
    const fresh = createEmptyInput();
    const v = validateCorrectedReticulocyteCountInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(v.errors);
    setResult(v.result);
    setCopied(false);
    setShared(false);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const summary = ['Corrected Reticulocyte Count Calculator', '', pageUrl, '', 'Omega Calculators'].join('\n');

  const handleCopy = async () => {
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = async () => {
    if (canShare) {
      try {
        await navigator.share({ title: metadata.title, url: pageUrl });
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
        return;
      } catch {
        /* noop */
      }
    }
    await handleCopy();
  };

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
        {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CorrectedReticulocyteCountForm input={input} errors={errors} result={result} onChange={apply} />

        <div className="grid grid-cols-[auto_auto_1fr] gap-3 border-t border-border pt-4">
          <button type="button" onClick={() => void handleCopy()} className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-3.5 text-xs font-semibold text-accent">
            {copied ? 'Copied!' : 'Copy link'}
          </button>
          <button type="button" onClick={() => void handleShare()} className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-3.5 text-xs font-semibold text-accent">
            <Share2 className="h-4 w-4 text-rose-500" />
            {shared ? 'Shared' : 'Share result'}
          </button>
          <div className="flex flex-col gap-2">
            <Button type="button" variant="outline" className="h-10 w-full rounded-xl text-xs" onClick={reload}>
              Reload calculator
            </Button>
            <Button type="button" variant="outline" className="h-10 w-full rounded-xl text-xs" disabled={inputsEqual(input, baseline)} onClick={reload}>
              Clear all changes
            </Button>
          </div>
        </div>

                <CalculatorActionsBar mode="feedback-only" />
      </div>
    </section>
  );
}