'use client';

import { Select } from '@/components/ui/select';
import { convertTempDisplay, modeLabel } from './calculation';
import type {
  DeathSolveMode,
  TimeOfDeathFieldErrors,
  TimeOfDeathInput,
  TimeOfDeathResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none';
const resultShell =
  'rounded-xl border border-border bg-[#e8f4fa] px-4 py-3';

interface Props {
  input: TimeOfDeathInput;
  errors: TimeOfDeathFieldErrors;
  result: TimeOfDeathResult | null;
  onChange: (input: TimeOfDeathInput) => void;
}

export function TimeOfDeathForm({ input, errors, result, onChange }: Props) {
  const setMode = (mode: DeathSolveMode) =>
    onChange({ ...input, mode });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Simplified algor mortis worksheet for forensic education only. Estimates
        are uncertain and cannot establish time or manner of death for legal or
        clinical purposes.
      </p>

      <div>
        <label className={labelClass} htmlFor="tod-mode">
          What to estimate
        </label>
        <Select
          id="tod-mode"
          className="h-11 text-sm"
          value={input.mode}
          onChange={(e) => setMode(e.target.value as DeathSolveMode)}
        >
          <option value="timeSinceDeath">{modeLabel('timeSinceDeath')}</option>
          <option value="bodyTemperature">
            {modeLabel('bodyTemperature')}
          </option>
        </Select>
      </div>

      {input.mode === 'timeSinceDeath' ? (
        <div>
          <label className={labelClass} htmlFor="tod-body">
            Body temperature
          </label>
          <div className={shellClass}>
            <input
              id="tod-body"
              className={inputClass}
              inputMode="decimal"
              value={input.bodyTemperature}
              onChange={(e) =>
                onChange({ ...input, bodyTemperature: e.target.value })
              }
              aria-invalid={Boolean(errors.bodyTemperature)}
              autoComplete="off"
            />
            <select
              className={selectClass}
              aria-label="Temperature unit"
              value={input.tempUnit}
              onChange={(e) => {
                const next = e.target.value as 'C' | 'F';
                onChange({
                  ...input,
                  tempUnit: next,
                  bodyTemperature: convertTempDisplay(
                    input.bodyTemperature,
                    input.tempUnit,
                    next,
                  ),
                  ambientTemperature: convertTempDisplay(
                    input.ambientTemperature,
                    input.tempUnit,
                    next,
                  ),
                });
              }}
            >
              <option value="C">°C</option>
              <option value="F">°F</option>
            </select>
          </div>
          {errors.bodyTemperature ? (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {errors.bodyTemperature}
            </p>
          ) : null}
        </div>
      ) : (
        <div>
          <label className={labelClass} htmlFor="tod-elapsed">
            Elapsed time since death
          </label>
          <div className={shellClass}>
            <input
              id="tod-elapsed"
              className={inputClass}
              inputMode="decimal"
              value={input.elapsedTime}
              onChange={(e) =>
                onChange({ ...input, elapsedTime: e.target.value })
              }
              aria-invalid={Boolean(errors.elapsedTime)}
              autoComplete="off"
            />
            <select
              className={selectClass}
              aria-label="Time unit"
              value={input.timeUnit}
              onChange={(e) =>
                onChange({
                  ...input,
                  timeUnit: e.target.value as 'hr' | 'min',
                })
              }
            >
              <option value="hr">hr</option>
              <option value="min">min</option>
            </select>
          </div>
          {errors.elapsedTime ? (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {errors.elapsedTime}
            </p>
          ) : null}
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="tod-ambient">
          Ambient temperature
        </label>
        <div className={shellClass}>
          <input
            id="tod-ambient"
            className={inputClass}
            inputMode="decimal"
            value={input.ambientTemperature}
            onChange={(e) =>
              onChange({ ...input, ambientTemperature: e.target.value })
            }
            aria-invalid={Boolean(errors.ambientTemperature)}
            autoComplete="off"
          />
          <select
            className={selectClass}
            aria-label="Ambient temperature unit"
            value={input.tempUnit}
            onChange={(e) => {
              const next = e.target.value as 'C' | 'F';
              onChange({
                ...input,
                tempUnit: next,
                bodyTemperature: convertTempDisplay(
                  input.bodyTemperature,
                  input.tempUnit,
                  next,
                ),
                ambientTemperature: convertTempDisplay(
                  input.ambientTemperature,
                  input.tempUnit,
                  next,
                ),
              });
            }}
          >
            <option value="C">°C</option>
            <option value="F">°F</option>
          </select>
        </div>
        {errors.ambientTemperature ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.ambientTemperature}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="space-y-3">
        {input.mode === 'timeSinceDeath' ? (
          <>
            <div className={resultShell}>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Estimated time since death
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
                {result ? result.formattedCentral : '—'}
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className={resultShell}>
                <p className="text-xs text-muted-foreground">Minimum (rough)</p>
                <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
                  {result ? result.formattedMin : '—'}
                </p>
              </div>
              <div className={resultShell}>
                <p className="text-xs text-muted-foreground">Maximum (rough)</p>
                <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
                  {result ? result.formattedMax : '—'}
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className={resultShell}>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Estimated body temperature
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
              {result?.formattedBodyTemp ?? '—'}
            </p>
          </div>
        )}

        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter the required temperatures{input.mode === 'bodyTemperature' ? ' and elapsed time' : ''}.
          </p>
        )}
      </div>
    </div>
  );
}