'use client';


import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import {
  calculatePoundsToOunces,
  formatMass,
  OUNCES_PER_POUND,
  shareResultText,
} from './calculation';
import {
  PoundsToOuncesForm,
  draftToInput,
  emptyDraft,
  type PoundsToOuncesDraft,
} from './PoundsToOuncesForm';
import { PoundsToOuncesResults } from './PoundsToOuncesResults';
import {
  DEFAULT_POUNDS_TO_OUNCES_INPUT,
  type PoundsToOuncesFieldErrors,
  type PoundsToOuncesResult,
} from './types';
import { isIncompleteNumber, validatePoundsToOunces } from './validation';

function syncDraftFromResult(
  draft: PoundsToOuncesDraft,
  result: PoundsToOuncesResult,
): PoundsToOuncesDraft {
  if (draft.source === 'pounds') {
    return { ...draft, ounces: formatMass(result.ounces) };
  }
  return { ...draft, pounds: formatMass(result.pounds) };
}

function clearOpposite(draft: PoundsToOuncesDraft): PoundsToOuncesDraft {
  if (draft.source === 'pounds') return { ...draft, ounces: '' };
  return { ...draft, pounds: '' };
}

function initialDraft(): PoundsToOuncesDraft {
  const initial = calculatePoundsToOunces(DEFAULT_POUNDS_TO_OUNCES_INPUT);
  return {
    source: 'pounds',
    pounds: formatMass(initial.pounds),
    ounces: formatMass(initial.ounces),
  };
}

export function PoundsToOuncesConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<PoundsToOuncesDraft>(initialDraft);
  const [errors, setErrors] = React.useState<PoundsToOuncesFieldErrors>({});
  const [result, setResult] = React.useState<PoundsToOuncesResult | null>(() =>
    calculatePoundsToOunces(DEFAULT_POUNDS_TO_OUNCES_INPUT),
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const evaluate = (next: PoundsToOuncesDraft) => {
    const sourceRaw = next.source === 'pounds' ? next.pounds : next.ounces;
    if (sourceRaw.trim() === '' || isIncompleteNumber(sourceRaw.trim().replace(/,/g, ''))) {
      setErrors({});
      setResult(null);
      setDraft(clearOpposite(next));
      return;
    }

    const input = draftToInput(next);
    const validation = validatePoundsToOunces(input);
    setErrors(validation.errors);
    if (!validation.isValid) {
      setResult(null);
      setDraft(next);
      return;
    }
    const nextResult = calculatePoundsToOunces(input);
    setResult(nextResult);
    setDraft(syncDraftFromResult(next, nextResult));
  };

  const payload = result ? shareResultText(result) : '';

  
  const handleReload = () => {
            setDraft(initialDraft());
            setErrors({});
            setResult(calculatePoundsToOunces(DEFAULT_POUNDS_TO_OUNCES_INPUT));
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
          <p className="text-xs font-normal text-muted-foreground">
            1 lb = {OUNCES_PER_POUND} oz exactly
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <PoundsToOuncesForm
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
          <PoundsToOuncesResults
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
        </PoundsToOuncesForm>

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
