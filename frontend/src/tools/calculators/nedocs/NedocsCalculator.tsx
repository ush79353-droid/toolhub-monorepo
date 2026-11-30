'use client';

import * as React from 'react';
import { Share2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { NedocsForm } from './NedocsForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type NedocsFieldErrors,
  type NedocsInput,
  type NedocsResult,
} from './types';
import { validateNedocsInput } from './validation';

export function NedocsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateNedocsInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<NedocsFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<NedocsResult | null>(
    () => initialValidation.result,
  );
  const [unavailableReason, setUnavailableReason] = React.useState<string | null>(
    () => initialValidation.unavailableReason,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const [feedback, setFeedback] = React.useState<'yes' | 'no' | null>(null);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const apply = (next: NedocsInput) => {
    const validation = validateNedocsInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    setUnavailableReason(validation.unavailableReason);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateNedocsInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setUnavailableReason(validation.unavailableReason);
    setCopied(false);
    setShared(false);
    setFeedback(null);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateNedocsInput(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setUnavailableReason(validation.unavailableReason);
    setCopied(false);
    setShared(false);
    setFeedback(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = [
    'NEDOCS Calculator (Weiss 2004)',
    '',
    result ? `NEDOCS: ${result.score} — ${result.bandLabel}` : unavailableReason ?? '',
    pageUrl,
    '',
    'Omega Calculators — educational only',
  ].join('\n');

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
        /* fall through */
      }
    }
    if (await copyTextToClipboard(pageUrl)) {
      setShared(true);
      window.setTimeout(() => setShared(false), 2000);
    }
  };

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <NedocsForm
        input={input}
        errors={errors}
        result={result}
        unavailableReason={unavailableReason}
        onChange={apply}
      />

      <div className="mt-4 flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={handleShare}>
          <Share2 className="mr-1.5 h-4 w-4" />
          {shared ? 'Link copied' : 'Share result'}
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={handleReload}>
          Reload calculator
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleClear}
          disabled={!dirty && !copied}
        >
          Clear all changes
        </Button>
      </div>

      {!isEmbed ? (
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span>Did we solve your problem today?</span>
          <Button
            type="button"
            variant={feedback === 'yes' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFeedback('yes')}
          >
            <ThumbsUp className="mr-1 h-4 w-4" />
            Yes
          </Button>
          <Button
            type="button"
            variant={feedback === 'no' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFeedback('no')}
          >
            <ThumbsDown className="mr-1 h-4 w-4" />
            No
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={handleCopy}>
            {copied ? 'Copied' : 'Copy summary'}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
