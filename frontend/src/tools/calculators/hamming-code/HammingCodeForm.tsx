'use client';

import {
  GUIDANCE_NOTE,
  MODE_OPTIONS,
  type HammingInput,
  type HammingMode,
  type HammingResult,
  type HcFieldErrors,
  type ParityType,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 font-mono text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: HammingInput;
  errors: HcFieldErrors;
  result: HammingResult | null;
  onChange: (next: HammingInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function BitGrid({ result }: { result: HammingResult }) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full min-w-[280px] border-collapse text-xs">
        <thead>
          <tr className="border-b border-border text-left">
            <th className="py-1.5 pr-2 font-semibold">Pos</th>
            <th className="py-1.5 pr-2 font-semibold">Type</th>
            <th className="py-1.5 font-semibold">Bit</th>
          </tr>
        </thead>
        <tbody>
          {result.cells.map((c) => (
            <tr
              key={c.position}
              className={`border-b border-border/60 ${
                c.isError ? 'bg-rose-100 text-rose-950' : ''
              }`}
            >
              <td className="py-1.5 pr-2 tabular-nums">{c.position}</td>
              <td className="py-1.5 pr-2">{c.label}</td>
              <td className="py-1.5 font-mono font-semibold">{c.bit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function HammingCodeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<HammingInput>) =>
    onChange({ ...input, ...partial });
  const encodeMode = input.mode === 'encode';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="hc-mode">
          Calculation mode
        </label>
        <select
          id="hc-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) =>
            patch({ mode: e.target.value as HammingMode })
          }
        >
          {MODE_OPTIONS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Parity type</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="hc-parity"
              checked={input.parity === 'even'}
              onChange={() => patch({ parity: 'even' as ParityType })}
              className="accent-primary"
            />
            Even parity
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="hc-parity"
              checked={input.parity === 'odd'}
              onChange={() => patch({ parity: 'odd' as ParityType })}
              className="accent-primary"
            />
            Odd parity
          </label>
        </div>
        <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.secded}
            onChange={(e) => patch({ secded: e.target.checked })}
            className="h-4 w-4 accent-primary"
          />
          Extended Hamming (SECDED overall parity)
        </label>
      </div>

      {encodeMode ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="hc-data">
            Enter binary data
          </label>
          <input
            id="hc-data"
            type="text"
            className={inputClass}
            placeholder="Enter binary digits (e.g. 1011)"
            value={input.dataBits}
            onChange={(e) => patch({ dataBits: e.target.value })}
            aria-invalid={Boolean(errors.dataBits)}
            spellCheck={false}
            autoComplete="off"
          />
          <FieldError message={errors.dataBits} />
        </div>
      ) : (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="hc-recv">
            Enter received Hamming Code
          </label>
          <input
            id="hc-recv"
            type="text"
            className={inputClass}
            placeholder="Enter received binary sequence"
            value={input.receivedCode}
            onChange={(e) => patch({ receivedCode: e.target.value })}
            aria-invalid={Boolean(errors.receivedCode)}
            spellCheck={false}
            autoComplete="off"
          />
          <FieldError message={errors.receivedCode} />
        </div>
      )}

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Results</p>
        {result ? (
          <p className="mb-3 text-xs font-medium text-primary">
            {result.statusLabel}
          </p>
        ) : null}
        <div className="space-y-3">
          {encodeMode ? (
            <>
              <ResultRow
                id="hc-out-code"
                label="Encoded Hamming Code"
                value={result?.encodedCode ?? '—'}
              />
              <ResultRow
                id="hc-out-r"
                label="Parity bits / positions"
                value={
                  result
                    ? `r=${result.parityBitCount} · ${result.parityPositions.join(', ')}`
                    : '—'
                }
              />
            </>
          ) : (
            <>
              <ResultRow
                id="hc-out-syn"
                label="Syndrome"
                value={
                  result
                    ? `${result.syndromeBits} (decimal ${result.syndromeDecimal})`
                    : '—'
                }
              />
              <ResultRow
                id="hc-out-err"
                label="Error position"
                value={
                  result?.errorPosition != null
                    ? String(result.errorPosition)
                    : result
                      ? 'None'
                      : '—'
                }
              />
              <ResultRow
                id="hc-out-corr"
                label="Corrected codeword"
                value={result?.correctedCode ?? '—'}
              />
              <ResultRow
                id="hc-out-data"
                label="Extracted data bits"
                value={result?.extractedData ?? '—'}
              />
            </>
          )}
        </div>
        {result ? <BitGrid result={result} /> : null}
        {result ? (
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-primary/15 bg-white/70 px-3 py-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
            {result.breakdownText}
          </pre>
        ) : null}
      </div>
    </div>
  );
}

function ResultRow({
  id,
  label,
  value,
}: {
  id: string;
  label: string;
  value: string;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        readOnly
        className={resultInputClass}
        value={value}
      />
    </div>
  );
}
