'use client';


import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { calculateDegreesToSeconds, formatAngleValue, shareResultText } from './calculation';
import {
  DegreesToSecondsForm,
  draftToInput,
  emptyDraft,
  type DegreesToSecondsDraft,
} from './DegreesToSecondsForm';
import { DegreesToSecondsResults } from './DegreesToSecondsResults';
import {
  ALL_UNITS,
  type DegreesToSecondsFieldErrors,
  type DegreesToSecondsResult,
} from './types';
import { validateDegreesToSeconds } from './validation';

function syncDraftFromResult(
  draft: DegreesToSecondsDraft,
  result: DegreesToSecondsResult,
): DegreesToSecondsDraft {
  return {
    ...draft,
    degrees: draft.source === 'degrees' ? draft.degrees : formatAngleValue(result.degrees),
    arcseconds:
      draft.source === 'arcseconds' ? draft.arcseconds : formatAngleValue(result.arcseconds),
    arcminutes:
      draft.source === 'arcminutes' ? draft.arcminutes : formatAngleValue(result.arcminutes),
    radians: draft.source === 'radians' ? draft.radians : formatAngleValue(result.radians),
    gradians: draft.source === 'gradians' ? draft.gradians : formatAngleValue(result.gradians),
    revolutions:
      draft.source === 'revolutions'
        ? draft.revolutions
        : formatAngleValue(result.revolutions),
  };
}

export function DegreesToSecondsConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<DegreesToSecondsDraft>(emptyDraft);
  const [errors, setErrors] = React.useState<DegreesToSecondsFieldErrors>({});
  const [result, setResult] = React.useState<DegreesToSecondsResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const evaluate = (next: DegreesToSecondsDraft) => {
    const input = draftToInput(next);
    const validation = validateDegreesToSeconds(input);
    setErrors(validation.errors);
    if (!validation.isValid) {
      setResult(null);
      if (input.value === null) {
        const cleared = emptyDraft();
        cleared.source = next.source;
        for (const unit of ALL_UNITS) {
          cleared[unit] = unit === next.source ? next[unit] : '';
        }
        setDraft(cleared);
      } else {
        setDraft(next);
      }
      return;
    }
    const nextResult = calculateDegreesToSeconds(input);
    setResult(nextResult);
    setDraft(syncDraftFromResult(next, nextResult));
  };

  const payload = result ? shareResultText(result) : '';

  
  const handleReload = () => {
            setDraft(emptyDraft());
            setErrors({});
            setResult(null);
            setCopied(false);
            setShared(false);
          };
  const handleClear = () => {
            setDraft(emptyDraft());
            setErrors({});
            setResult(null);
            setCopied(false);
            setShared(false);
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
          <p className="text-xs font-normal text-muted-foreground">1° = 3,600″ (arcseconds)</p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <DegreesToSecondsForm
          draft={draft}
          errors={errors}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReload={handleReload}
          onReset={handleClear}
        >
          <DegreesToSecondsResults
            result={result}
            invalid={Object.keys(errors).length > 0}
            copied={copied}
            shared={shared}
            canShare={canShare || Boolean(result)}
            onCopy={() => {
              if (!result) return;
              const text =
                typeof window !== 'undefined'
                  ? `${payload}\n\n${window.location.href}`
                  : payload;
              void copyTextToClipboard(text).then((ok) => {
                if (!ok) return;
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              });
            }}
            onShare={() => {
              if (!result) return;
              const text =
                typeof window !== 'undefined'
                  ? `${payload}\n\n${window.location.href}`
                  : payload;
              if (typeof navigator.share === 'function') {
                void navigator
                  .share({
                    title: metadata.title,
                    text,
                    url: typeof window !== 'undefined' ? window.location.href : undefined,
                  })
                  .then(() => {
                    setShared(true);
                    window.setTimeout(() => setShared(false), 2000);
                  })
                  .catch(() => {
                    void copyTextToClipboard(text).then((ok) => {
                      if (!ok) return;
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 2000);
                    });
                  });
                return;
              }
              void copyTextToClipboard(text).then((ok) => {
                if (!ok) return;
                setShared(true);
                window.setTimeout(() => setShared(false), 2000);
              });
            }}
          />
        </DegreesToSecondsForm>

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={payload}
          copyText={payload}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
