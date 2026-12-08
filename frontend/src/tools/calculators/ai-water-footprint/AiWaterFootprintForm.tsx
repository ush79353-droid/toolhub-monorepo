'use client';

import { AI_MODELS, USER_SCALES, type UserScale } from './models';
import type {
  AiWaterFootprintFieldErrors,
  AiWaterFootprintInput,
  AiWaterFootprintResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: AiWaterFootprintInput;
  errors: AiWaterFootprintFieldErrors;
  result: AiWaterFootprintResult | null;
  onChange: (input: AiWaterFootprintInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Readout({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span className="flex-1">{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function AiWaterFootprintForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AiWaterFootprintInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="aiw-model">
            AI model
          </label>
          <select
            id="aiw-model"
            className={selectClass}
            value={input.modelId}
            onChange={(e) => set({ modelId: e.target.value })}
          >
            {AI_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="aiw-q">
            Number of queries per day per user
          </label>
          <div className={shellClass}>
            <input
              id="aiw-q"
              className={inputClass}
              inputMode="decimal"
              value={input.queriesPerDay}
              onChange={(e) => set({ queriesPerDay: e.target.value })}
              autoComplete="off"
            />
          </div>
        </div>
        <fieldset>
          <legend className={labelClass}>
            Calculate the AI footprint for…
          </legend>
          <div className="space-y-2 text-sm text-accent">
            {USER_SCALES.map((s) => (
              <label key={s.id} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="aiw-scale"
                  checked={input.userScale === s.id}
                  onChange={() => set({ userScale: s.id as UserScale })}
                />
                {s.label}
              </label>
            ))}
          </div>
          {!input.userScale ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Select one user scale to calculate.
            </p>
          ) : null}
        </fieldset>
      </div>

      {result ? (
        <div className={sectionClass}>
          <Readout
            label="Total water use"
            value={String(result.waterMlPerDay)}
            unit="mL/day"
          />
          <Readout
            label="Total energy use"
            value={String(result.energyWhPerDay)}
            unit="Wh/day"
          />
          <Readout
            label="Equivalent showers / year"
            value={String(result.showersPerYear)}
            unit=""
          />
          <Readout
            label="Equivalent 500 mL bottles / year"
            value={String(result.bottlesPerYear)}
            unit=""
          />
        </div>
      ) : null}

      {result ? (
        <p className="text-sm text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {result ? (
        <p className="text-xs text-muted-foreground">{result.sourceNote}</p>
      ) : null}
      {errors.form ? <FieldError message={errors.form} /> : null}
      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </div>
  );
}
