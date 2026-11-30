'use client';

import * as React from 'react';
import { Share2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { Vision2020Form } from './Vision2020Form';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type Vision2020FieldErrors,
  type Vision2020Input,
  type Vision2020Result,
} from './types';
import { validateVision2020Input } from './validation';

export function Vision2020Calculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateVision2020Input(initial);
  const [baseline, setBaseline] = React.useState<Vision2020Input>(() => initial);
  const [input, setInput] = React.useState<Vision2020Input>(() => initial);
  const [errors, setErrors] = React.useState<Vision2020FieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<Vision2020Result | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const [feedback, setFeedback] = React.useState<'yes' | 'no' | null>(null);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const apply = (next: Vision2020Input) => {
    const validation = validateVision2020Input(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateVision2020Input(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setFeedback(null);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateVision2020Input(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setFeedback(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summaryLines = [
    '20/20 Vision Calculator for 2020',
    '',
    'Educational CONSTANCES lifestyle worksheet — not an eye exam.',
  ];
  if (result) {
    summaryLines.push(
      '',
      `${result.scoreLabel}: ${result.score}`,
      `Interpretation: ${result.interpretation}`,
    );
  }
  summaryLines.push('', pageUrl, '', 'Omega Calculators');
  const summary = summaryLines.join('\n');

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

      <Vision2020Form
        input={input}
        errors={errors}
        result={result}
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
          {result ? (
            <Button type="button" variant="ghost" size="sm" onClick={handleCopy}>
              {copied ? 'Copied' : 'Copy summary'}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
