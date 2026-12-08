'use client';

import {
  DESIRED_ELEMENTS,
  FERTILIZER_PRESETS,
  findPreset,
  type DesiredElement,
} from './presets';
import type {
  LabelType,
  WaterSolubleFertilizerFieldErrors,
  WaterSolubleFertilizerInput,
  WaterSolubleFertilizerResult,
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
  input: WaterSolubleFertilizerInput;
  errors: WaterSolubleFertilizerFieldErrors;
  result: WaterSolubleFertilizerResult | null;
  onChange: (input: WaterSolubleFertilizerInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  onChange,
  readOnly,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  onChange: (v: string) => void;
  readOnly?: boolean;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div
        className={`${shellClass} ${readOnly ? 'bg-muted/30' : ''}`}
      >
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          readOnly={readOnly}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        {unit ? (
          <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
    </div>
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

function strOrEmpty(n: number | null | undefined): string {
  return n == null ? '' : String(n);
}

export function WaterSolubleFertilizerForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<WaterSolubleFertilizerInput>) =>
    onChange({ ...input, ...patch });

  const preset = findPreset(input.presetId);
  const locked = Boolean(preset && !preset.custom);

  const applyPreset = (presetId: string) => {
    const p = findPreset(presetId);
    if (!p) {
      set({ presetId });
      return;
    }
    set({
      presetId,
      labelN: strOrEmpty(p.labelN),
      labelP: strOrEmpty(p.labelP),
      labelK: strOrEmpty(p.labelK),
      ca: strOrEmpty(p.ca),
      mg: strOrEmpty(p.mg),
      fe: strOrEmpty(p.fe),
      s: strOrEmpty(p.s),
      mn: strOrEmpty(p.mn),
      zn: strOrEmpty(p.zn),
      cu: strOrEmpty(p.cu),
      mo: strOrEmpty(p.mo),
      b: strOrEmpty(p.b),
    });
  };

  const pLabel = input.labelType === 'npk' ? 'P₂O₅' : 'P';
  const kLabel = input.labelType === 'npk' ? 'K₂O' : 'K';

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="wsf-preset">
            Fertilizer presets
          </label>
          <select
            id="wsf-preset"
            className={selectClass}
            value={input.presetId}
            onChange={(e) => applyPreset(e.target.value)}
          >
            {FERTILIZER_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <fieldset>
          <legend className={labelClass}>Label type</legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            {(
              [
                ['npk', 'N-P-K'],
                ['elemental', 'Elemental percentage'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="wsf-label-type"
                  checked={input.labelType === id}
                  onChange={() => set({ labelType: id as LabelType })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <Num
          id="wsf-n"
          label="N"
          value={input.labelN}
          unit="%"
          readOnly={locked}
          onChange={(labelN) => set({ labelN, presetId: 'custom' })}
        />
        <Num
          id="wsf-p"
          label={pLabel}
          value={input.labelP}
          unit="%"
          readOnly={locked}
          onChange={(labelP) => set({ labelP, presetId: 'custom' })}
        />
        <Num
          id="wsf-k"
          label={kLabel}
          value={input.labelK}
          unit="%"
          readOnly={locked}
          onChange={(labelK) => set({ labelK, presetId: 'custom' })}
        />
        {result?.impossibleComposition ? (
          <p className="text-xs text-rose-600" role="alert">
            Elemental percentage sum &gt; 100% is impossible.
          </p>
        ) : null}
        <Readout
          label="Current elemental sum"
          value={result ? String(result.elementalSum) : '—'}
          unit="%"
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Your requirements</p>
        <div>
          <label className={labelClass} htmlFor="wsf-el">
            Desired element
          </label>
          <select
            id="wsf-el"
            className={selectClass}
            value={input.desiredElement}
            onChange={(e) =>
              set({ desiredElement: e.target.value as DesiredElement })
            }
          >
            {DESIRED_ELEMENTS.map((el) => (
              <option key={el.id || 'select'} value={el.id}>
                {el.label}
              </option>
            ))}
          </select>
        </div>
        {input.desiredElement ? (
          <>
            <Num
              id="wsf-ppm"
              label="Target concentration"
              value={input.targetPpm}
              unit="ppm"
              onChange={(targetPpm) => set({ targetPpm })}
            />
            <Num
              id="wsf-vol"
              label="Diluted solution volume"
              value={input.volumeL}
              unit="L"
              onChange={(volumeL) => set({ volumeL })}
            />
            <Readout
              label="Fertilizer rate"
              value={
                result?.fertilizerRateMgPerL != null
                  ? String(result.fertilizerRateMgPerL)
                  : '—'
              }
              unit="mg/L"
            />
            <Readout
              label="Fertilizer weight"
              value={
                result?.fertilizerWeightG != null
                  ? String(result.fertilizerWeightG)
                  : '—'
              }
              unit="g"
            />
          </>
        ) : null}
      </div>

      {result ? (
        <p className="text-sm text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? <FieldError message={errors.form} /> : null}
      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </div>
  );
}
