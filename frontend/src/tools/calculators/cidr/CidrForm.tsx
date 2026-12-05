'use client';

import type { ReactNode } from 'react';
import * as React from 'react';
import {
  CIDR_MODE_OPTIONS,
  GUIDANCE_NOTE,
  type CidrFieldErrors,
  type CidrInput,
  type CidrMode,
  type CidrResult,
  type OctetQuad,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-center font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: CidrInput;
  errors: CidrFieldErrors;
  result: CidrResult | null;
  onChange: (next: CidrInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent sm:px-4"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-xs transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function OctetInputs({
  idPrefix,
  labels,
  value,
  onChange,
}: {
  idPrefix: string;
  labels: [string, string, string, string];
  value: OctetQuad;
  onChange: (next: OctetQuad) => void;
}) {
  const keys: (keyof OctetQuad)[] = ['o1', 'o2', 'o3', 'o4'];
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {keys.map((k, i) => (
        <div key={k}>
          <label className={labelClass} htmlFor={`${idPrefix}-${k}`}>
            {labels[i]}
          </label>
          <input
            id={`${idPrefix}-${k}`}
            className={inputClass}
            value={value[k]}
            onChange={(e) =>
              onChange({ ...value, [k]: e.target.value })
            }
            inputMode="numeric"
            maxLength={3}
            autoComplete="off"
          />
        </div>
      ))}
    </div>
  );
}

function ResultRow({ label, value }: { label: string; value: string }) {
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

function fmt(n: number): string {
  return n.toLocaleString('en-US');
}

export function CidrForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<CidrInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="cidr-mode">
          I want to convert…
        </label>
        <select
          id="cidr-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) =>
            patch({ mode: e.target.value as CidrMode })
          }
        >
          {CIDR_MODE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {input.mode === 'cidr-to-range' ? (
        <>
          <div className={sectionClass}>
            <OctetInputs
              idPrefix="cidr-ip"
              labels={[
                'First octet of IP',
                'Second octet of IP',
                'Third octet of IP',
                'Fourth octet of IP',
              ]}
              value={input.ip}
              onChange={(ip) => patch({ ip })}
            />
            <FieldError message={errors.ip} />
          </div>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="cidr-prefix">
              Subnet mask (CIDR)
            </label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">/</span>
              <input
                id="cidr-prefix"
                className={`${inputClass} max-w-[6rem]`}
                value={input.prefix}
                onChange={(e) => patch({ prefix: e.target.value })}
                inputMode="numeric"
                maxLength={2}
                autoComplete="off"
              />
            </div>
            <FieldError message={errors.prefix} />
          </div>
        </>
      ) : (
        <>
          <div className={sectionClass}>
            <p className="mb-2 text-[13px] font-medium text-accent">
              Start IP address
            </p>
            <OctetInputs
              idPrefix="cidr-start"
              labels={['Octet 1', 'Octet 2', 'Octet 3', 'Octet 4']}
              value={input.start}
              onChange={(start) => patch({ start })}
            />
            <FieldError message={errors.start} />
          </div>
          <div className={sectionClass}>
            <p className="mb-2 text-[13px] font-medium text-accent">
              End IP address
            </p>
            <OctetInputs
              idPrefix="cidr-end"
              labels={['Octet 1', 'Octet 2', 'Octet 3', 'Octet 4']}
              value={input.end}
              onChange={(end) => patch({ end })}
            />
            <FieldError message={errors.end} />
          </div>
        </>
      )}

      <Accordion
        title="Result"
        open={input.resultsOpen}
        onToggle={() => patch({ resultsOpen: !input.resultsOpen })}
      >
        {!result ? (
          <p className="text-sm text-muted-foreground">
            Enter a valid IPv4 address and prefix (or IP range) to see
            results.
          </p>
        ) : result.kind === 'cidr-to-range' ? (
          <div className={outClass}>
            <ResultRow label="IP address" value={result.ip} />
            <ResultRow label="Subnet mask" value={result.subnetMask} />
            <ResultRow label="Wildcard mask" value={result.wildcardMask} />
            <ResultRow label="CIDR notation" value={result.cidrNotation} />
            <ResultRow
              label="Network address"
              value={result.networkAddress}
            />
            <ResultRow
              label="Broadcast address"
              value={result.broadcastAddress}
            />
            <ResultRow
              label="First usable IP"
              value={result.firstUsable ?? '—'}
            />
            <ResultRow
              label="Last usable IP"
              value={result.lastUsable ?? '—'}
            />
            <ResultRow
              label="Total IP addresses"
              value={fmt(result.totalAddresses)}
            />
            <ResultRow
              label="Usable host addresses"
              value={`${fmt(result.usableHosts)} (${result.usableNote})`}
            />
            <ResultRow
              label="Network bits"
              value={String(result.networkBits)}
            />
            <ResultRow
              label="Host bits"
              value={String(result.hostBits)}
            />
            <ResultRow label="IP address class" value={result.ipClass} />
            <ResultRow label="Binary (dotted)" value={result.binaryIp} />
            <ResultRow
              label="Network / host bits"
              value={result.binaryNetworkHost}
            />
          </div>
        ) : (
          <div className="space-y-3">
            <div className={outClass}>
              <ResultRow
                label="Range"
                value={`${result.startIp} – ${result.endIp}`}
              />
              <ResultRow
                label="CIDR blocks"
                value={String(result.blockCount)}
              />
              <ResultRow
                label="All blocks"
                value={result.blocks.map((b) => b.cidr).join('\n')}
              />
            </div>
            {result.blocks.map((b) => (
              <div key={b.cidr} className={outClass}>
                <ResultRow label="CIDR" value={b.cidr} />
                <ResultRow label="Start" value={b.start} />
                <ResultRow label="End" value={b.end} />
                <ResultRow label="Prefix" value={`/${b.prefix}`} />
                <ResultRow
                  label="Total addresses"
                  value={fmt(b.totalAddresses)}
                />
              </div>
            ))}
          </div>
        )}
      </Accordion>
    </div>
  );
}
