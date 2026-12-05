'use client';

import * as React from 'react';
import {
  GUIDANCE_NOTE,
  INPUT_FORMATS,
  formatHint,
  type InputFormat,
  type IpConverterInput,
  type IpConverterResult,
  type IpFieldErrors,
  type Ipv4Results,
  type Ipv6Results,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const infoClass =
  'rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-950';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: IpConverterInput;
  errors: IpFieldErrors;
  result: IpConverterResult | null;
  onChange: (next: IpConverterInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function ResultRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [copied, setCopied] = React.useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="border-b border-border/50 py-2 last:border-0">
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="rounded-md border border-border bg-white px-2 py-0.5 text-[11px] font-medium text-accent"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <p className="break-all font-mono text-sm text-accent">{value}</p>
    </div>
  );
}

function Ipv4Block({ r }: { r: Ipv4Results }) {
  return (
    <>
      <ResultRow label="Standard IPv4" value={r.dotted} />
      <ResultRow label="Binary" value={r.binary} />
      <ResultRow label="Hexadecimal (dotted)" value={r.hexDotted} />
      <ResultRow label="Hexadecimal (continuous)" value={r.hexContinuous} />
      <ResultRow label="Decimal" value={r.decimal} />
      <ResultRow label="Octal (dotted)" value={r.octalDotted} />
      <ResultRow label="Octal (continuous)" value={r.octalContinuous} />
    </>
  );
}

function Ipv6Block({ r }: { r: Ipv6Results }) {
  return (
    <>
      <ResultRow label="Compressed IPv6" value={r.compressed} />
      <ResultRow label="Expanded IPv6" value={r.expanded} />
      <ResultRow label="Hexadecimal groups" value={r.hexGroups} />
      <ResultRow label="Binary (16-bit groups)" value={r.binary} />
      <ResultRow label="Decimal (128-bit)" value={r.decimal} />
    </>
  );
}

export function IpConverterForm({ input, errors, result, onChange }: Props) {
  const [copiedAll, setCopiedAll] = React.useState(false);
  const patch = (partial: Partial<IpConverterInput>) =>
    onChange({ ...input, ...partial });

  const handleCopyAll = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
      setCopiedAll(true);
      window.setTimeout(() => setCopiedAll(false), 1500);
    } catch {
      setCopiedAll(false);
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ip-format">
          Input format
        </label>
        <select
          id="ip-format"
          className={selectClass}
          value={input.format}
          onChange={(e) =>
            patch({ format: e.target.value as InputFormat })
          }
        >
          {INPUT_FORMATS.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ip-addr">
          IP address
        </label>
        <input
          id="ip-addr"
          className={inputClass}
          value={input.address}
          onChange={(e) => patch({ address: e.target.value })}
          placeholder="Enter an IP address"
          autoComplete="off"
          spellCheck={false}
        />
        <FieldError message={errors.address} />
      </div>

      <div className={infoClass}>{formatHint(input.format)}</div>

      <div className={outClass}>
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-accent">
            Conversion results
          </h3>
          <button
            type="button"
            onClick={() => void handleCopyAll()}
            disabled={!result}
            className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
          >
            {copiedAll ? 'Copied all' : 'Copy all'}
          </button>
        </div>
        {!result ? (
          <p className="text-sm text-muted-foreground">
            Enter a valid address to see conversions.
          </p>
        ) : (
          <>
            <p className="mb-2 text-xs text-muted-foreground">
              Detected: {result.detectedFormat} ({result.version.toUpperCase()})
            </p>
            {result.results.version === 'ipv4' ? (
              <Ipv4Block r={result.results} />
            ) : (
              <Ipv6Block r={result.results} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
