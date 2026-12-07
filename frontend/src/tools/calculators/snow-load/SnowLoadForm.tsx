'use client';

import {
  SNOW_DENSITIES_KG_M3,
  SNOW_TYPE_LABELS,
} from './calculation';
import { SNOW_PROVINCES } from './locations';
import type {
  SnowLoadFieldErrors,
  SnowLoadInput,
  SnowLoadResult,
  SnowType,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent';

interface Props {
  input: SnowLoadInput;
  errors: SnowLoadFieldErrors;
  result: SnowLoadResult | null;
  onChange: (input: SnowLoadInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit?: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`sl-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`sl-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        {unit ? <span className={unitClass}>{unit}</span> : null}
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function SnowLoadForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SnowLoadInput>) =>
    onChange({ ...input, ...patch });
  const province =
    SNOW_PROVINCES.find((p) => p.name === input.province) ?? SNOW_PROVINCES[0];
  const pitchDeg = result?.pitchDeg ?? 0;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni roof snow weight vs NBC 2020 Part 9 permissible load. Densities
        from Omni; Ss/Sr from NBC Table C-2 curated cities. Approximation only.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Your roof</p>
        <Field
          id="L"
          label="Roof length"
          unit="m"
          value={input.lengthM}
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Field
          id="W"
          label="Roof width"
          unit="m"
          value={input.widthM}
          error={errors.widthM}
          onChange={(widthM) => set({ widthM })}
        />
        <Field
          id="pitch"
          label="Roof pitch (x:12)"
          unit=":12"
          value={input.pitchX12}
          error={errors.pitchX12}
          onChange={(pitchX12) => set({ pitchX12 })}
        />
        <div>
          <p className={labelClass}>Roof pitch</p>
          <div className={readClass}>
            <span>{pitchDeg.toFixed(2)}</span>
            <span className="text-xs text-muted-foreground">deg</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Snow load on roof</p>
        <Field
          id="cover"
          label="Snow cover thickness"
          unit="cm"
          value={input.coverCm}
          error={errors.coverCm}
          onChange={(coverCm) => set({ coverCm })}
        />
        <div>
          <label className={labelClass} htmlFor="sl-type">
            Snow type
          </label>
          <select
            id="sl-type"
            className={selectClass}
            value={input.snowType}
            onChange={(e) => set({ snowType: e.target.value as SnowType })}
          >
            {(Object.keys(SNOW_TYPE_LABELS) as SnowType[]).map((key) => (
              <option key={key} value={key}>
                {SNOW_TYPE_LABELS[key]} ({SNOW_DENSITIES_KG_M3[key]} kg/m³)
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className={labelClass}>Snow load</p>
          <div className={readClass}>
            <span>{result ? result.snowLoadKpa.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">kN/m²</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Total snow weight</p>
          <div className={readClass}>
            <span>
              {result ? result.totalSnowWeightKg.toFixed(1) : '—'}
            </span>
            <span className="text-xs text-muted-foreground">kg</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          The location of your house
        </p>
        <div>
          <label className={labelClass} htmlFor="sl-prov">
            Province/territory
          </label>
          <select
            id="sl-prov"
            className={selectClass}
            value={input.province}
            onChange={(e) => {
              const next = SNOW_PROVINCES.find((p) => p.name === e.target.value);
              set({
                province: e.target.value,
                location: next?.locations[0]?.name ?? '',
              });
            }}
          >
            {SNOW_PROVINCES.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="sl-loc">
            Location
          </label>
          <select
            id="sl-loc"
            className={selectClass}
            value={input.location}
            onChange={(e) => set({ location: e.target.value })}
          >
            {province.locations.map((l) => (
              <option key={l.name} value={l.name}>
                {l.name} (Ss {l.ssKpa} / Sr {l.srKpa})
              </option>
            ))}
          </select>
          {errors.location ? (
            <p className="mt-1 text-xs text-rose-600">{errors.location}</p>
          ) : null}
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showAdvanced}
            onChange={(e) => set({ showAdvanced: e.target.checked })}
          />
          Show advanced options
        </label>
        {input.showAdvanced ? (
          <>
            <Field
              id="cw"
              label="Roof exposure Cw"
              unit=""
              value={input.exposureCw}
              error={errors.exposureCw}
              onChange={(exposureCw) => set({ exposureCw })}
            />
            <Field
              id="cs"
              label="Slipperiness Cs"
              unit=""
              value={input.slipperinessCs}
              error={errors.slipperinessCs}
              onChange={(slipperinessCs) => set({ slipperinessCs })}
            />
            <Field
              id="is"
              label="Building importance Is"
              unit=""
              value={input.importanceIs}
              error={errors.importanceIs}
              onChange={(importanceIs) => set({ importanceIs })}
            />
          </>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Permissible load on roof
        </p>
        <div>
          <p className={labelClass}>Maximum load</p>
          <div className={readClass}>
            <span>{result ? result.maxLoadKpa.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">kN/m²</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Maximum snow cover thickness</p>
          <div className={readClass}>
            <span>{result ? result.maxCoverCm.toFixed(2) : '—'}</span>
            <span className="text-xs text-muted-foreground">cm</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Maximum snow weight</p>
          <div className={readClass}>
            <span>{result ? result.maxWeightKg.toFixed(1) : '—'}</span>
            <span className="text-xs text-muted-foreground">kg</span>
          </div>
        </div>
      </div>

      {result ? (
        <p
          className={`text-xs ${
            result.shouldShovel ? 'font-medium text-rose-700' : 'text-muted-foreground'
          }`}
        >
          {result.interpretation}
        </p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
