'use client';

import * as React from 'react';
import { generateHash } from './calculation';
import {
  GENERATE_ALGOS,
  GUIDANCE_NOTE,
  HASH_EXAMPLES,
  type GenerateAlgo,
  type HashIdentifierInput,
  type HashIdentifierResult,
  type HashMode,
  type HiFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const textareaClass =
  'min-h-[6.5rem] w-full resize-y rounded-lg border border-border bg-white px-3 py-2 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const calloutClass =
  'rounded-xl border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-sky-950';

interface Props {
  input: HashIdentifierInput;
  errors: HiFieldErrors;
  result: HashIdentifierResult | null;
  onChange: (next: HashIdentifierInput) => void;
  onGenerateResult: (result: HashIdentifierResult) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HashIdentifierForm({
  input,
  errors,
  result,
  onChange,
  onGenerateResult,
}: Props) {
  const [genBusy, setGenBusy] = React.useState(false);
  const [genError, setGenError] = React.useState<string | undefined>();
  const patch = (partial: Partial<HashIdentifierInput>) =>
    onChange({ ...input, ...partial });

  const runGenerate = async () => {
    setGenError(undefined);
    if (!input.generateText) {
      setGenError('Please enter text to hash.');
      return;
    }
    setGenBusy(true);
    try {
      const digest = await generateHash(
        input.generateText,
        input.generateAlgo
      );
      onGenerateResult({
        mode: 'generate',
        original: input.generateText,
        normalized: digest,
        format: input.generateAlgo,
        hexValid: true,
        charCount: digest.length,
        byteLength: digest.length / 2,
        bitLength: digest.length * 4,
        candidates: [],
        explanation: `Generated ${input.generateAlgo} digest of the input text.`,
        statusLabel: 'Hash generated',
        generatedDigest: digest,
        generateAlgo: input.generateAlgo,
        summaryText: [
          'Hash Identifier — Generate',
          `Algorithm: ${input.generateAlgo}`,
          `Input: ${input.generateText}`,
          `Digest: ${digest}`,
        ].join('\n'),
        modelNote:
          'Generation uses Web Crypto for SHA-* and a compact MD5 implementation.',
        disclaimer:
          'Generated digests are for education. Do not use MD5/SHA-1 for security-critical collision resistance.',
      });
    } catch {
      setGenError('Hash generation failed in this browser.');
    } finally {
      setGenBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>Mode</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="hi-mode"
              checked={input.mode === 'identify'}
              onChange={() => patch({ mode: 'identify' as HashMode })}
              className="accent-primary"
            />
            Identify hash
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="hi-mode"
              checked={input.mode === 'generate'}
              onChange={() => patch({ mode: 'generate' as HashMode })}
              className="accent-primary"
            />
            Generate hash
          </label>
        </div>
      </div>

      {input.mode === 'identify' ? (
        <>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="hi-hash">
              Hash
            </label>
            <textarea
              id="hi-hash"
              className={textareaClass}
              placeholder="Paste your hash here..."
              value={input.hashText}
              onChange={(e) => patch({ hashText: e.target.value })}
              spellCheck={false}
              autoComplete="off"
            />
            <FieldError message={errors.hashText} />
          </div>

          <div className={sectionClass}>
            <button
              type="button"
              className="flex w-full items-center justify-between text-left text-[13px] font-semibold text-accent"
              aria-expanded={input.examplesOpen}
              onClick={() =>
                patch({ examplesOpen: !input.examplesOpen })
              }
            >
              Examples of hashes
              <span aria-hidden>{input.examplesOpen ? '▴' : '▾'}</span>
            </button>
            {input.examplesOpen ? (
              <ul className="mt-3 max-h-56 space-y-2 overflow-y-auto">
                {HASH_EXAMPLES.map((ex) => (
                  <li key={ex.label}>
                    <button
                      type="button"
                      className="w-full rounded-lg border border-border bg-white px-3 py-2 text-left hover:bg-muted/40"
                      onClick={() =>
                        patch({ hashText: ex.hash, mode: 'identify' })
                      }
                    >
                      <span className="text-xs font-semibold text-accent">
                        {ex.label}
                      </span>
                      <span className="mt-0.5 block truncate font-mono text-[11px] text-muted-foreground">
                        {ex.hash}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-muted-foreground">
                        {ex.note}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </>
      ) : (
        <>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="hi-gen-text">
              Enter text to hash
            </label>
            <input
              id="hi-gen-text"
              type="text"
              className={inputClass}
              value={input.generateText}
              onChange={(e) => patch({ generateText: e.target.value })}
            />
            <FieldError message={errors.generateText ?? genError} />
          </div>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="hi-gen-algo">
              Hash algorithm
            </label>
            <select
              id="hi-gen-algo"
              className={selectClass}
              value={input.generateAlgo}
              onChange={(e) =>
                patch({
                  generateAlgo: e.target.value as GenerateAlgo,
                })
              }
            >
              {GENERATE_ALGOS.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            className="h-11 w-full rounded-lg bg-primary text-sm font-medium text-primary-foreground disabled:opacity-50"
            onClick={() => void runGenerate()}
            disabled={genBusy}
          >
            {genBusy ? 'Generating…' : 'Generate digest'}
          </button>
        </>
      )}

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Results</p>
        {result ? (
          <>
            <p className="mb-2 text-xs font-medium text-primary">
              {result.statusLabel}
            </p>
            <div className="space-y-3">
              <ResultRow
                label="Character count"
                value={String(result.charCount)}
              />
              {result.mode === 'identify' && result.hexValid ? (
                <>
                  <ResultRow
                    label="Byte / bit length"
                    value={`${result.byteLength} bytes · ${result.bitLength} bits`}
                  />
                  <ResultRow label="Format" value={result.format} />
                </>
              ) : null}
              {result.mode === 'generate' && result.generatedDigest ? (
                <ResultRow
                  label={`${result.generateAlgo} digest`}
                  value={result.generatedDigest}
                />
              ) : null}
              {result.mode === 'identify' && !result.hexValid ? (
                <ResultRow label="Format" value={result.format} />
              ) : null}
            </div>
            {result.candidates.length > 0 ? (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[280px] border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="py-1.5 pr-2 font-semibold">Algorithm</th>
                      <th className="py-1.5 pr-2 font-semibold">Bits</th>
                      <th className="py-1.5 font-semibold">Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.candidates.map((c) => (
                      <tr
                        key={c.name}
                        className="border-b border-border/60"
                      >
                        <td className="py-1.5 pr-2 font-medium">{c.name}</td>
                        <td className="py-1.5 pr-2 tabular-nums">
                          {c.bits || '—'}
                        </td>
                        <td className="py-1.5 text-muted-foreground">
                          {c.reason}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {result.explanation}
            </p>
          </>
        ) : (
          <p className="text-xs text-muted-foreground">
            Paste a hash or generate a digest to see results.
          </p>
        )}
      </div>

      <div className={calloutClass}>
        A raw hex digest of a given length can belong to several algorithms.
        This tool lists possible matches and recognized formats—it does not
        “decrypt” hashes.
      </div>
    </div>
  );
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <input
        type="text"
        readOnly
        className={resultInputClass}
        value={value}
      />
    </div>
  );
}
