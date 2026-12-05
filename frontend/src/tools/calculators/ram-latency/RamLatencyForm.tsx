'use client';

import * as React from 'react';
import {
  formatNs,
  formatOptionalNs,
  trimNumDisplay,
} from './calculation';
import { convertDisplayedFrequency } from './units';
import {
  FREQ_UNITS,
  GUIDANCE_NOTE,
  MEMORY_OPTIONS,
  type CommandRate,
  type FreqUnit,
  type MemoryType,
  type RamLatencyInput,
  type RamLatencyResult,
  type RlFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm text-primary outline-none';

interface Props {
  input: RamLatencyInput;
  errors: RlFieldErrors;
  result: RamLatencyResult | null;
  onChange: (next: RamLatencyInput) => void;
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
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent"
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
        <div className="space-y-3 border-t border-border px-3.5 pb-3.5 pt-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function RamLatencyForm({ input, errors, result, onChange }: Props) {
  const [timingsOpen, setTimingsOpen] = React.useState(false);
  const patch = (partial: Partial<RamLatencyInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="rl-type">
            Memory type
          </label>
          <select
            id="rl-type"
            className={`${selectClass} w-full`}
            value={input.memoryType}
            onChange={(e) =>
              patch({ memoryType: e.target.value as MemoryType })
            }
          >
            {MEMORY_OPTIONS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="rl-freq">
            Memory frequency
          </label>
          <div className="flex gap-2">
            <input
              id="rl-freq"
              className={inputClass}
              inputMode="decimal"
              value={input.frequency}
              onChange={(e) => patch({ frequency: e.target.value })}
            />
            <select
              className={`${selectClass} w-[7.5rem] shrink-0`}
              value={input.frequencyUnit}
              onChange={(e) => {
                const next = e.target.value as FreqUnit;
                patch({
                  frequency: convertDisplayedFrequency(
                    input.frequency,
                    input.frequencyUnit,
                    next
                  ),
                  frequencyUnit: next,
                });
              }}
              aria-label="Frequency unit"
            >
              {FREQ_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.frequency} />
          <p className="mt-1 text-[11px] text-muted-foreground">
            MT/s = data rate · MHz/GHz = DDR clock (data rate = 2× clock)
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="rl-cl">
            CAS latency (CL)
          </label>
          <input
            id="rl-cl"
            className={inputClass}
            inputMode="decimal"
            value={input.casLatency}
            onChange={(e) => patch({ casLatency: e.target.value })}
          />
          <FieldError message={errors.casLatency} />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Clock cycles
          </p>
        </div>
      </div>

      <Accordion
        title="Additional RAM timings"
        open={timingsOpen}
        onToggle={() => setTimingsOpen((v) => !v)}
      >
        <div>
          <label className={labelClass} htmlFor="rl-trcd">
            tRCD (cycles)
          </label>
          <input
            id="rl-trcd"
            className={inputClass}
            inputMode="decimal"
            value={input.tRCD}
            onChange={(e) => patch({ tRCD: e.target.value })}
            placeholder="Optional"
          />
          <FieldError message={errors.tRCD} />
        </div>
        <div>
          <label className={labelClass} htmlFor="rl-trp">
            tRP (cycles)
          </label>
          <input
            id="rl-trp"
            className={inputClass}
            inputMode="decimal"
            value={input.tRP}
            onChange={(e) => patch({ tRP: e.target.value })}
            placeholder="Optional"
          />
          <FieldError message={errors.tRP} />
        </div>
        <div>
          <label className={labelClass} htmlFor="rl-tras">
            tRAS (cycles)
          </label>
          <input
            id="rl-tras"
            className={inputClass}
            inputMode="decimal"
            value={input.tRAS}
            onChange={(e) => patch({ tRAS: e.target.value })}
            placeholder="Optional"
          />
          <FieldError message={errors.tRAS} />
        </div>
        <div>
          <label className={labelClass} htmlFor="rl-cr">
            Command rate
          </label>
          <select
            id="rl-cr"
            className={`${selectClass} w-full`}
            value={input.commandRate}
            onChange={(e) =>
              patch({ commandRate: e.target.value as CommandRate })
            }
          >
            <option value="">Not specified</option>
            <option value="1T">1T</option>
            <option value="2T">2T</option>
          </select>
        </div>
      </Accordion>

      <div className={`${outClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">Results</p>
        <div>
          <p className={labelClass}>RAM CAS latency</p>
          <input
            readOnly
            className={`${resultInputClass} text-lg font-semibold`}
            value={result ? formatNs(result.casLatencyNs) : ''}
            placeholder="—"
            aria-live="polite"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className={labelClass}>Effective data rate</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result
                  ? `${trimNumDisplay(result.dataRateMTs)} MT/s`
                  : ''
              }
              placeholder="—"
            />
          </div>
          <div>
            <p className={labelClass}>Memory clock</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result ? `${trimNumDisplay(result.clockMhz)} MHz` : ''
              }
              placeholder="—"
            />
          </div>
          <div>
            <p className={labelClass}>Clock cycle time (tCK)</p>
            <input
              readOnly
              className={resultInputClass}
              value={result ? formatNs(result.tckNs) : ''}
              placeholder="—"
            />
          </div>
          <div>
            <p className={labelClass}>Bandwidth (1×64-bit)</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result
                  ? `${trimNumDisplay(result.bandwidthMBps)} MB/s`
                  : ''
              }
              placeholder="—"
            />
          </div>
          <div>
            <p className={labelClass}>tRCD duration</p>
            <input
              readOnly
              className={resultInputClass}
              value={formatOptionalNs(result?.tRCDNs ?? null)}
            />
          </div>
          <div>
            <p className={labelClass}>tRP duration</p>
            <input
              readOnly
              className={resultInputClass}
              value={formatOptionalNs(result?.tRPNs ?? null)}
            />
          </div>
          <div>
            <p className={labelClass}>tRAS duration</p>
            <input
              readOnly
              className={resultInputClass}
              value={formatOptionalNs(result?.tRASNs ?? null)}
            />
          </div>
          <div>
            <p className={labelClass}>CL+tRCD+tRP+tRAS (cycles)</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result?.timingSumCycles != null
                  ? String(result.timingSumCycles)
                  : 'Enter all timings'
              }
            />
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground">
          Timing-cycle sum is a reference only—not measured end-to-end latency.
        </p>
      </div>
    </div>
  );
}
