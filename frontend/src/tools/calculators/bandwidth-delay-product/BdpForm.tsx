'use client';

import {
  BANDWIDTH_UNITS,
  BDP_UNITS,
  GUIDANCE_NOTE,
  RTT_UNITS,
  type BandwidthUnit,
  type BdpFieldErrors,
  type BdpInput,
  type BdpResult,
  type BdpUnit,
  type RttUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const readonlyClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums font-medium text-accent outline-none';

interface Props {
  input: BdpInput;
  errors: BdpFieldErrors;
  result: BdpResult | null;
  onChange: (next: BdpInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BdpForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<BdpInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bdp-bw">
          Bandwidth
        </label>
        <div className="grid grid-cols-[1fr_6.5rem] gap-2">
          <input
            id="bdp-bw"
            className={inputClass}
            value={input.bandwidth}
            onChange={(e) => patch({ bandwidth: e.target.value })}
            inputMode="decimal"
          />
          <select
            className={selectClass}
            value={input.bandwidthUnit}
            onChange={(e) =>
              patch({ bandwidthUnit: e.target.value as BandwidthUnit })
            }
            aria-label="Bandwidth unit"
          >
            {BANDWIDTH_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          bit/s units are bits; B/s·KB/s·MB/s·GB/s are bytes (×8).
        </p>
        <FieldError message={errors.bandwidth} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bdp-rtt">
          Round-trip delay time (RTT)
        </label>
        <div className="grid grid-cols-[1fr_5.5rem] gap-2">
          <input
            id="bdp-rtt"
            className={inputClass}
            value={input.rtt}
            onChange={(e) => patch({ rtt: e.target.value })}
            inputMode="decimal"
          />
          <select
            className={selectClass}
            value={input.rttUnit}
            onChange={(e) => patch({ rttUnit: e.target.value as RttUnit })}
            aria-label="RTT unit"
          >
            {RTT_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.rtt} />
      </div>

      <div className={outClass}>
        <label className={labelClass} htmlFor="bdp-out">
          Bandwidth delay product (BDP)
        </label>
        <div className="grid grid-cols-[1fr_5.5rem] gap-2">
          <input
            id="bdp-out"
            className={readonlyClass}
            value={result ? result.displayValue : '—'}
            readOnly
            aria-live="polite"
          />
          <select
            className={selectClass}
            value={input.bdpUnit}
            onChange={(e) => patch({ bdpUnit: e.target.value as BdpUnit })}
            aria-label="BDP output unit"
          >
            {BDP_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        {result ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Equivalent: {result.equivalentBytes} (SI decimal)
          </p>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter bandwidth and RTT to calculate BDP.
          </p>
        )}
      </div>
    </div>
  );
}
