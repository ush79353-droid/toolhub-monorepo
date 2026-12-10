'use client';


import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { calculateMgToCc, formatMeasure, shareResultText } from './calculation';
import { MgToCcForm, draftToInput, emptyDraft, type MgToCcDraft } from './MgToCcForm';
import { MgToCcResults } from './MgToCcResults';
import type { MgToCcFieldErrors, MgToCcResult } from './types';
import { isIncompleteNumber, validateMgToCc } from './validation';

function syncDraftFromResult(draft: MgToCcDraft, result: MgToCcResult): MgToCcDraft {
  if (draft.source === 'mass') {
    return { ...draft, volumeCc: formatMeasure(result.volumeCc) };
  }
  return { ...draft, massMg: formatMeasure(result.massMg) };
}

function clearDependent(draft: MgToCcDraft): MgToCcDraft {
  if (draft.source === 'mass') return { ...draft, volumeCc: '' };
  return { ...draft, massMg: '' };
}

export function MgToCcConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<MgToCcDraft>(emptyDraft);
  const [errors, setErrors] = React.useState<MgToCcFieldErrors>({});
  const [result, setResult] = React.useState<MgToCcResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const evaluate = (next: MgToCcDraft) => {
    const accordionOnly =
      next.massMg === draft.massMg &&
      next.volumeCc === draft.volumeCc &&
      next.mode === draft.mode &&
      next.source === draft.source &&
      next.substance === draft.substance &&
      next.densityValue === draft.densityValue &&
      next.densityUnit === draft.densityUnit &&
      next.concentrationValue === draft.concentrationValue &&
      next.concentrationUnit === draft.concentrationUnit &&
      next.substanceOpen !== draft.substanceOpen;

    if (accordionOnly) {
      setDraft(next);
      return;
    }

    const sourceRaw = next.source === 'mass' ? next.massMg : next.volumeCc;
    if (sourceRaw.trim() === '' || isIncompleteNumber(sourceRaw.trim().replace(/,/g, ''))) {
      setErrors({});
      setResult(null);
      setDraft(clearDependent(next));
      return;
    }

    const input = draftToInput(next);
    const validation = validateMgToCc(input);
    setErrors(validation.errors);
    if (!validation.isValid) {
      setResult(null);
      setDraft(next);
      return;
    }
    const nextResult = calculateMgToCc(input);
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
            setDraft({
              ...draft,
              massMg: '',
              volumeCc: '',
              concentrationValue: draft.mode === 'medication' ? '' : draft.concentrationValue,
              densityValue:
                draft.mode === 'substance' && draft.substance === 'custom'
                  ? ''
                  : draft.densityValue,
            });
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
            mg ↔ cc needs concentration or density · 1 cc = 1 mL
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <MgToCcForm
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
          <MgToCcResults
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
        </MgToCcForm>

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
