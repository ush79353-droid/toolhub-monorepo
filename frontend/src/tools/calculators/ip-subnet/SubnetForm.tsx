'use client';

import * as React from 'react';
import {
  GUIDANCE_NOTE,
  type MaskInputMode,
  type SubFieldErrors,
  type SubnetInput,
  type SubnetResult,
} from './types';
import {
  cidrToSubnetMask,
  parseCidr,
  subnetMaskToCIDR,
  unsignedIntegerToIPv4,
  validateSubnetMask,
} from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: SubnetInput;
  errors: SubFieldErrors;
  result: SubnetResult | null;
  onChange: (next: SubnetInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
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

export function SubnetForm({ input, errors, result, onChange }: Props) {
  const [copiedAll, setCopiedAll] = React.useState(false);
  const patch = (partial: Partial<SubnetInput>) =>
    onChange({ ...input, ...partial });

  const setMode = (mode: MaskInputMode) => {
    if (mode === input.mode) return;
    if (mode === 'cidr') {
      const m = validateSubnetMask(input.mask);
      const n = m != null ? subnetMaskToCIDR(m) : parseCidr(input.cidr);
      patch({
        mode,
        cidr: n != null ? String(n) : input.cidr,
        mask:
          n != null
            ? unsignedIntegerToIPv4(cidrToSubnetMask(n))
            : input.mask,
      });
      return;
    }
    const n = parseCidr(input.cidr);
    patch({
      mode,
      mask:
        n != null
          ? unsignedIntegerToIPv4(cidrToSubnetMask(n))
          : input.mask,
      cidr: n != null ? String(n) : input.cidr,
    });
  };

  const setCidr = (cidr: string) => {
    const n = parseCidr(cidr);
    patch({
      cidr,
      mask:
        n != null
          ? unsignedIntegerToIPv4(cidrToSubnetMask(n))
          : input.mask,
    });
  };

  const setMask = (mask: string) => {
    const m = validateSubnetMask(mask);
    const n = m != null ? subnetMaskToCIDR(m) : null;
    patch({
      mask,
      cidr: n != null ? String(n) : input.cidr,
    });
  };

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
        <label className={labelClass} htmlFor="sub-ip">
          IP address
        </label>
        <input
          id="sub-ip"
          className={inputClass}
          value={input.ip}
          onChange={(e) => patch({ ip: e.target.value })}
          placeholder="192.168.1.1"
          autoComplete="off"
          spellCheck={false}
        />
        <FieldError message={errors.ip} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sub-mode">
          Subnet mask input
        </label>
        <select
          id="sub-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => setMode(e.target.value as MaskInputMode)}
        >
          <option value="cidr">CIDR prefix</option>
          <option value="mask">Dotted subnet mask</option>
        </select>
      </div>

      {input.mode === 'cidr' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="sub-cidr">
            CIDR prefix
          </label>
          <div className="grid grid-cols-[auto_1fr] items-center gap-2">
            <span className="text-sm text-muted-foreground">/</span>
            <input
              id="sub-cidr"
              className={inputClass}
              value={input.cidr}
              onChange={(e) => setCidr(e.target.value)}
              placeholder="24"
              inputMode="numeric"
            />
          </div>
          {parseCidr(input.cidr) != null ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Mask:{' '}
              {unsignedIntegerToIPv4(
                cidrToSubnetMask(parseCidr(input.cidr)!)
              )}
            </p>
          ) : null}
          <FieldError message={errors.cidr} />
        </div>
      ) : (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="sub-mask">
            Subnet mask
          </label>
          <input
            id="sub-mask"
            className={inputClass}
            value={input.mask}
            onChange={(e) => setMask(e.target.value)}
            placeholder="255.255.255.0"
            autoComplete="off"
            spellCheck={false}
          />
          {validateSubnetMask(input.mask) != null ? (
            <p className="mt-1 text-xs text-muted-foreground">
              CIDR: /
              {subnetMaskToCIDR(validateSubnetMask(input.mask)!)}
            </p>
          ) : null}
          <FieldError message={errors.mask} />
        </div>
      )}

      <div className={outClass}>
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-accent">
            Subnet calculation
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
            Enter a valid IP and CIDR or mask to calculate.
          </p>
        ) : (
          <>
            <ResultRow label="Network address" value={result.networkAddress} />
            <ResultRow
              label="Broadcast address"
              value={result.broadcastAddress}
            />
            <ResultRow label="Subnet mask" value={result.subnetMask} />
            <ResultRow label="Wildcard mask" value={result.wildcardMask} />
            <ResultRow label="CIDR" value={`/${result.cidr}`} />
            <ResultRow
              label="Network bits"
              value={String(result.networkBits)}
            />
            <ResultRow label="Host bits" value={String(result.hostBits)} />
            <ResultRow
              label="Total addresses"
              value={result.totalAddresses.toLocaleString('en-US')}
            />
            <ResultRow
              label="Usable hosts"
              value={`${result.usableHosts.toLocaleString('en-US')} — ${result.usableNote}`}
            />
            <ResultRow
              label="First usable IP"
              value={result.firstUsable ?? '—'}
            />
            <ResultRow
              label="Last usable IP"
              value={result.lastUsable ?? '—'}
            />
            <ResultRow label="IP range" value={result.ipRange} />
            <ResultRow label="IP class" value={result.ipClass} />
            <ResultRow label="IP type" value={result.ipType} />
            <ResultRow label="Binary IP" value={result.binaryIp} />
            <ResultRow label="Binary mask" value={result.binaryMask} />
            <ResultRow
              label="Binary network"
              value={result.binaryNetwork}
            />
            <ResultRow
              label="Binary broadcast"
              value={result.binaryBroadcast}
            />
          </>
        )}
      </div>
    </div>
  );
}
