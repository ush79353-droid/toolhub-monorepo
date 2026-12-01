'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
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
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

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

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug;

  const handleCopy = async () => {
    if (await copyTextToClipboard(`${metadata.title}\n\n${pageUrl}`)) {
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
        // fall through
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
          toolSlug={typeof metadata !== 'undefined' ? metadata.slug : undefined}
          shareUrl={typeof window !== 'undefined' ? window.location.href : undefined}
          shareTitle={typeof metadata !== 'undefined' ? metadata.title : undefined}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled={inputsEqual(input, baseline)}
        />
      </div>
    </section>
  );
}
