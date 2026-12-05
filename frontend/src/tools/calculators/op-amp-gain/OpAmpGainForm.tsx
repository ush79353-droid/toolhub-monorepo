'use client';

import * as React from 'react';
import { formatResistance } from './calculation';
import { OpAmpCircuitDiagram } from './OpAmpCircuitDiagram';
import {
  GUIDANCE_NOTE,
  RES_UNITS,
  type OaFieldErrors,
  type OpAmpGainInput,
  type OpAmpGainResult,
  type OpAmpType,
  type ResistanceUnit,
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
  input: OpAmpGainInput;
  errors: OaFieldErrors;
  result: OpAmpGainResult | null;
  onChange: (next: OpAmpGainInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function OpAmpGainForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<OpAmpGainInput>) =>
    onChange({ ...input, ...partial });

  const rinLabel = result
    ? formatResistance(result.rinOhm)
    : `${input.rin || '—'} ${RES_UNITS.find((u) => u.value === input.rinUnit)?.label ?? ''}`;
  const rfLabel = result
    ? formatResistance(result.rfOhm)
    : `${input.rf || '—'} ${RES_UNITS.find((u) => u.value === input.rfUnit)?.label ?? ''}`;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>Op-amp type</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="oa-type"
              checked={input.type === 'inverting'}
              onChange={() => patch({ type: 'inverting' as OpAmpType })}
            />
            Inverting op-amp
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="oa-type"
              checked={input.type === 'non-inverting'}
              onChange={() => patch({ type: 'non-inverting' as OpAmpType })}
            />
            Non-inverting op-amp
          </label>
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="oa-rin">
          Input resistance (Rin)
        </label>
        <div className="flex gap-2">
          <input
            id="oa-rin"
            className={inputClass}
            inputMode="decimal"
            value={input.rin}
            onChange={(e) => patch({ rin: e.target.value })}
            placeholder="e.g. 1"
          />
          <select
            className={`${selectClass} w-[5.5rem] shrink-0`}
            value={input.rinUnit}
            onChange={(e) =>
              patch({ rinUnit: e.target.value as ResistanceUnit })
            }
            aria-label="Rin unit"
          >
            {RES_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.rin} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="oa-rf">
          Feedback resistance (Rf)
        </label>
        <div className="flex gap-2">
          <input
            id="oa-rf"
            className={inputClass}
            inputMode="decimal"
            value={input.rf}
            onChange={(e) => patch({ rf: e.target.value })}
            placeholder="e.g. 10"
          />
          <select
            className={`${selectClass} w-[5.5rem] shrink-0`}
            value={input.rfUnit}
            onChange={(e) =>
              patch({ rfUnit: e.target.value as ResistanceUnit })
            }
            aria-label="Rf unit"
          >
            {RES_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.rf} />
      </div>

      <OpAmpCircuitDiagram
        type={input.type}
        rinLabel={rinLabel}
        rfLabel={rfLabel}
      />

      <div className={outClass}>
        <p className="mb-2 text-[13px] font-semibold text-accent">Gain</p>
        <div>
          <p className={labelClass}>Voltage gain (Av)</p>
          <input
            type="text"
            readOnly
            className={resultInputClass}
            value={result?.primaryValue ?? ''}
            placeholder="—"
            aria-live="polite"
          />
        </div>
        {result ? (
          <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <p>
              <span className="font-medium text-accent">Formula:</span>{' '}
              {result.formula}
            </p>
            <p>
              <span className="font-medium text-accent">Substitution:</span>{' '}
              {result.substitution}
            </p>
            <p>
              <span className="font-medium text-accent">Phase:</span>{' '}
              {result.phaseNote}
            </p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter positive Rin and Rf to calculate gain.
          </p>
        )}
      </div>
    </div>
  );
}
