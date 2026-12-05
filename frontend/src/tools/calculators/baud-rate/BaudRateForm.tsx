'use client';

import * as React from 'react';
import {
  BAUD_UNITS,
  FREQ_UNITS,
  FSK_ASSUMPTION,
  FSK_FREQ_UNITS,
  GUIDANCE_NOTE,
  type BaudMethod,
  type BaudRateInput,
  type BaudRateResult,
  type BaudUnit,
  type BrFieldErrors,
  type FreqUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: BaudRateInput;
  errors: BrFieldErrors;
  result: BaudRateResult | null;
  onChange: (next: BaudRateInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const METHODS: { id: BaudMethod; label: string }[] = [
  { id: 'simple', label: 'Simple rate' },
  { id: 'ask', label: 'Bandwidth of ASK' },
  { id: 'fsk', label: 'Bandwidth of FSK' },
  { id: 'frequency', label: 'Baud rate to frequency' },
];

export function BaudRateForm({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<BaudRateInput>) =>
    onChange({ ...input, ...partial });

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(
        `${result.displayPrimary} (${result.formula})`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>Calculated rate by</p>
        <div className="flex flex-col gap-2">
          {METHODS.map((m) => (
            <label
              key={m.id}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="baud-method"
                checked={input.method === m.id}
                onChange={() => patch({ method: m.id })}
                className="accent-primary"
              />
              {m.label}
            </label>
          ))}
        </div>
      </div>

      {input.method === 'simple' ? (
        <>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="br-bps">
              Bits per second
            </label>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <input
                id="br-bps"
                className={inputClass}
                value={input.bitsPerSecond}
                onChange={(e) => patch({ bitsPerSecond: e.target.value })}
                placeholder="Enter bit rate"
                inputMode="decimal"
              />
              <span className="flex h-11 items-center text-xs text-muted-foreground">
                bits/s
              </span>
            </div>
            <FieldError message={errors.bitsPerSecond} />
          </div>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="br-k">
              Bits per symbol
            </label>
            <input
              id="br-k"
              className={inputClass}
              value={input.bitsPerSymbol}
              onChange={(e) => patch({ bitsPerSymbol: e.target.value })}
              placeholder="Enter bits per symbol"
              inputMode="decimal"
            />
            <FieldError message={errors.bitsPerSymbol} />
          </div>
        </>
      ) : null}

      {input.method === 'ask' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="br-ask">
            ASK bandwidth
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="br-ask"
              className={inputClass}
              value={input.askBandwidth}
              onChange={(e) => patch({ askBandwidth: e.target.value })}
              placeholder="Enter bandwidth"
              inputMode="decimal"
            />
            <select
              className={selectClass}
              value={input.askUnit}
              onChange={(e) =>
                patch({ askUnit: e.target.value as FreqUnit })
              }
              aria-label="ASK bandwidth unit"
            >
              {FREQ_UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Ideal binary ASK Nyquist model: B = BW / 2.
          </p>
          <FieldError message={errors.askBandwidth} />
        </div>
      ) : null}

      {input.method === 'fsk' ? (
        <>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="br-fsk-bw">
              FSK bandwidth
            </label>
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <input
                id="br-fsk-bw"
                className={inputClass}
                value={input.fskBandwidth}
                onChange={(e) => patch({ fskBandwidth: e.target.value })}
                inputMode="decimal"
              />
              <select
                className={selectClass}
                value={input.fskBwUnit}
                onChange={(e) =>
                  patch({ fskBwUnit: e.target.value as FreqUnit })
                }
                aria-label="FSK bandwidth unit"
              >
                {FSK_FREQ_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.fskBandwidth} />
          </div>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="br-fsk-sep">
              Frequency separation
            </label>
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <input
                id="br-fsk-sep"
                className={inputClass}
                value={input.frequencySeparation}
                onChange={(e) =>
                  patch({ frequencySeparation: e.target.value })
                }
                inputMode="decimal"
              />
              <select
                className={selectClass}
                value={input.fskSepUnit}
                onChange={(e) =>
                  patch({ fskSepUnit: e.target.value as FreqUnit })
                }
                aria-label="Frequency separation unit"
              >
                {FSK_FREQ_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.frequencySeparation} />
          </div>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="br-fsk-k">
              Bits per symbol
            </label>
            <input
              id="br-fsk-k"
              className={inputClass}
              value={input.fskBitsPerSymbol}
              onChange={(e) => patch({ fskBitsPerSymbol: e.target.value })}
              inputMode="decimal"
            />
            <p className="mt-1 text-xs text-muted-foreground">{FSK_ASSUMPTION}</p>
            <FieldError message={errors.fskBitsPerSymbol} />
          </div>
        </>
      ) : null}

      {input.method === 'frequency' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="br-baud">
            Baud rate
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="br-baud"
              className={inputClass}
              value={input.baudRate}
              onChange={(e) => patch({ baudRate: e.target.value })}
              inputMode="decimal"
            />
            <select
              className={selectClass}
              value={input.baudUnit}
              onChange={(e) =>
                patch({ baudUnit: e.target.value as BaudUnit })
              }
              aria-label="Baud unit"
            >
              {BAUD_UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.baudRate} />
        </div>
      ) : null}

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-accent">
            {input.method === 'frequency'
              ? 'Symbol frequency'
              : input.method === 'fsk'
                ? 'Estimated baud rate'
                : 'Baud rate'}
          </h3>
          <button
            type="button"
            onClick={() => void handleCopy()}
            disabled={!result}
            className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        {!result ? (
          <p className="text-sm text-muted-foreground">
            Enter valid inputs to calculate.
          </p>
        ) : (
          <div className="space-y-1.5">
            <p className="text-lg font-semibold tabular-nums text-accent">
              {result.displayPrimary}
            </p>
            <p className="text-xs text-muted-foreground">
              Formula: {result.formula}
            </p>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
            {result.secondary ? (
              <p className="text-xs text-muted-foreground">{result.secondary}</p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
