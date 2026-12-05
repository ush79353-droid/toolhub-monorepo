'use client';

import * as React from 'react';
import { getGateInputCount } from './calculation';
import { LogicGateDiagram } from './LogicGateDiagram';
import {
  GATE_OPTIONS,
  GUIDANCE_NOTE,
  type Bit,
  type GateType,
  type LogicGateInput,
  type LogicGateResult,
  type LgFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const bitBtn =
  'h-11 flex-1 rounded-lg border text-sm font-semibold outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: LogicGateInput;
  errors: LgFieldErrors;
  result: LogicGateResult | null;
  onChange: (next: LogicGateInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function BitToggle({
  label,
  id,
  value,
  onChange,
}: {
  label: string;
  id: string;
  value: Bit;
  onChange: (v: Bit) => void;
}) {
  return (
    <div className={sectionClass}>
      <p className={labelClass} id={id}>
        {label}
      </p>
      <div className="flex gap-2" role="group" aria-labelledby={id}>
        {([0, 1] as Bit[]).map((v) => (
          <button
            key={v}
            type="button"
            className={`${bitBtn} ${
              value === v
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-white text-accent'
            }`}
            onClick={() => onChange(v)}
            aria-pressed={value === v}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}

export function LogicGateForm({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<LogicGateInput>) =>
    onChange({ ...input, ...partial });
  const dual = getGateInputCount(input.gate) === 2;

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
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
        <label className={labelClass} htmlFor="lg-gate">
          Logic Gate Input
        </label>
        <select
          id="lg-gate"
          className={selectClass}
          value={input.gate}
          onChange={(e) => patch({ gate: e.target.value as GateType })}
        >
          {GATE_OPTIONS.map((g) => (
            <option key={g.value} value={g.value}>
              {g.label}
            </option>
          ))}
        </select>
      </div>

      <div className={`grid gap-3 ${dual ? 'sm:grid-cols-2' : ''}`}>
        <BitToggle
          label="Input A"
          id="lg-a"
          value={input.a}
          onChange={(a) => patch({ a })}
        />
        {dual ? (
          <BitToggle
            label="Input B"
            id="lg-b"
            value={input.b}
            onChange={(b) => patch({ b })}
          />
        ) : null}
      </div>

      <div className={outClass}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-accent">Output</p>
          <button
            type="button"
            onClick={() => void handleCopy()}
            disabled={!result}
            className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        {result ? (
          <div className="space-y-2">
            <p className="font-mono text-3xl font-semibold text-primary">
              Y = {result.y}
            </p>
            <p className="text-sm text-accent">
              Gate: <strong>{result.gate}</strong>
            </p>
            <p className="font-mono text-sm text-muted-foreground">
              {result.expression}
            </p>
            <p className="text-xs text-muted-foreground">
              A={result.a}
              {result.b != null ? ` · B=${result.b}` : ''}
            </p>
          </div>
        ) : null}
      </div>

      {result ? (
        <LogicGateDiagram
          gate={result.gate}
          a={result.a}
          b={input.b}
          y={result.y}
        />
      ) : null}

      {result ? (
        <div className={sectionClass}>
          <p className="mb-2 text-[13px] font-semibold text-accent">
            Truth table
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[200px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-1.5 pr-2 font-semibold">A</th>
                  {dual ? (
                    <th className="py-1.5 pr-2 font-semibold">B</th>
                  ) : null}
                  <th className="py-1.5 font-semibold">Y</th>
                </tr>
              </thead>
              <tbody>
                {result.truthTable.map((row) => {
                  const active =
                    row.a === result.a &&
                    (row.b == null || row.b === result.b);
                  return (
                    <tr
                      key={`${row.a}-${row.b}`}
                      className={`border-b border-border/70 ${
                        active ? 'bg-primary/10 font-semibold' : ''
                      }`}
                    >
                      <td className="py-1.5 pr-2 font-mono">{row.a}</td>
                      {dual ? (
                        <td className="py-1.5 pr-2 font-mono">{row.b}</td>
                      ) : null}
                      <td className="py-1.5 font-mono text-primary">
                        {row.y}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}
