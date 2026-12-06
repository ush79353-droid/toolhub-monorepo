'use client';

import { RadiationDoseResults } from './RadiationDoseResults';
import type {
  DistanceUnit,
  RadiationDoseFieldErrors,
  RadiationDoseInput,
  RadiationDoseResult,
  XrayKind,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'text-sm font-semibold text-accent border-b border-border pb-1';

interface Props {
  input: RadiationDoseInput;
  errors: RadiationDoseFieldErrors;
  result: RadiationDoseResult | null;
  onChange: (input: RadiationDoseInput) => void;
}

function NumRow({
  id,
  label,
  value,
  error,
  onValue,
  suffix,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onValue: (v: string) => void;
  suffix?: string;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <div className={shellClass}>
          <input
            id={id}
            className={inputClass}
            inputMode="decimal"
            value={value}
            onChange={(e) => onValue(e.target.value)}
            aria-invalid={Boolean(error)}
            autoComplete="off"
          />
        </div>
        {suffix ? (
          <span className="flex h-11 items-center text-xs text-muted-foreground">
            {suffix}
          </span>
        ) : null}
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function YesNo({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className="flex gap-4 text-sm text-accent">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={value === true}
            onChange={() => onChange(true)}
          />
          Yes
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={value === false}
            onChange={() => onChange(false)}
          />
          No
        </label>
      </div>
    </fieldset>
  );
}

export function RadiationDoseForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<RadiationDoseInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-5">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational annual dose estimate from typical contribution factors.
        Default natural background totals 287 mrem/year. Not a personal
        dosimeter or cancer-risk model.
      </p>

      <div className="space-y-3">
        <h3 className={sectionClass}>Natural sources</h3>
        <NumRow
          id="rd-internal"
          label="Body's internal radiation"
          value={input.internalMrem}
          error={errors.internalMrem}
          onValue={(v) => set({ internalMrem: v })}
          suffix="mrem/yr"
        />
        <NumRow
          id="rd-cosmic"
          label="Cosmic radiation (sea level)"
          value={input.cosmicMrem}
          error={errors.cosmicMrem}
          onValue={(v) => set({ cosmicMrem: v })}
          suffix="mrem/yr"
        />
        <NumRow
          id="rd-terr"
          label="Terrestrial radiation"
          value={input.terrestrialMrem}
          error={errors.terrestrialMrem}
          onValue={(v) => set({ terrestrialMrem: v })}
          suffix="mrem/yr"
        />
      </div>

      <div className="space-y-3">
        <h3 className={sectionClass}>Everyday life (past year)</h3>
        <NumRow
          id="rd-cigs"
          label="Cigarettes per day"
          value={input.cigarettesPerDay}
          error={errors.cigarettesPerDay}
          onValue={(v) => set({ cigarettesPerDay: v })}
        />
        <YesNo
          label="Lived near a nuclear plant?"
          value={input.nearNuclear}
          onChange={(v) => set({ nearNuclear: v })}
        />
        <YesNo
          label="Lived near a coal-powered plant?"
          value={input.nearCoal}
          onChange={(v) => set({ nearCoal: v })}
        />
        <YesNo
          label="Lived in a stone/concrete/brick house?"
          value={input.stoneHouse}
          onChange={(v) => set({ stoneHouse: v })}
        />
        <YesNo
          label="Had a smoke detector?"
          value={input.smokeDetector}
          onChange={(v) => set({ smokeDetector: v })}
        />
        <YesNo
          label="Porcelain crowns / veneers / false teeth?"
          value={input.porcelainDental}
          onChange={(v) => set({ porcelainDental: v })}
        />
        <NumRow
          id="rd-worker"
          label="Radiation worker dose"
          value={input.workerMrem}
          error={errors.workerMrem}
          onValue={(v) => set({ workerMrem: v })}
          suffix="mrem/yr"
        />
      </div>

      <div className="space-y-3">
        <h3 className={sectionClass}>Long-distance travel</h3>
        <div>
          <label className={labelClass} htmlFor="rd-travel">
            Distance flown
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="rd-travel"
                className={inputClass}
                inputMode="decimal"
                value={input.travelDistance}
                onChange={(e) => set({ travelDistance: e.target.value })}
                aria-invalid={Boolean(errors.travelDistance)}
                autoComplete="off"
              />
            </div>
            <select
              className={selectClass}
              value={input.travelUnit}
              aria-label="Travel distance unit"
              onChange={(e) =>
                set({ travelUnit: e.target.value as DistanceUnit })
              }
            >
              <option value="mi">mi</option>
              <option value="km">km</option>
            </select>
          </div>
          {errors.travelDistance ? (
            <p className="mt-1 text-xs text-rose-600">{errors.travelDistance}</p>
          ) : null}
        </div>
        <YesNo
          label="Airport screening devices?"
          value={input.airportScreening}
          onChange={(v) => set({ airportScreening: v })}
        />
        <YesNo
          label="Luggage X-ray scanned while held?"
          value={input.luggageXray}
          onChange={(v) => set({ luggageXray: v })}
        />
      </div>

      <div className="space-y-3">
        <h3 className={sectionClass}>Medical sources</h3>
        <div>
          <label className={labelClass} htmlFor="rd-xray">
            Number of X-rays
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="rd-xray"
                className={inputClass}
                inputMode="numeric"
                value={input.xrayCount}
                onChange={(e) => set({ xrayCount: e.target.value })}
                aria-invalid={Boolean(errors.xrayCount)}
                autoComplete="off"
              />
            </div>
            <select
              className={selectClass}
              value={input.xrayKind}
              aria-label="X-ray type"
              onChange={(e) => set({ xrayKind: e.target.value as XrayKind })}
            >
              <option value="dental">Dental</option>
              <option value="chest">Chest</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        <NumRow
          id="rd-ct-abd"
          label="CT pelvis / abdomen"
          value={input.ctAbdomenCount}
          error={errors.ctAbdomenCount}
          onValue={(v) => set({ ctAbdomenCount: v })}
          suffix="exams"
        />
        <NumRow
          id="rd-ct-chest"
          label="CT chest"
          value={input.ctChestCount}
          error={errors.ctChestCount}
          onValue={(v) => set({ ctChestCount: v })}
          suffix="exams"
        />
        <NumRow
          id="rd-ct-head"
          label="CT head"
          value={input.ctHeadCount}
          error={errors.ctHeadCount}
          onValue={(v) => set({ ctHeadCount: v })}
          suffix="exams"
        />
        <NumRow
          id="rd-mammo"
          label="Mammograms"
          value={input.mammogramCount}
          error={errors.mammogramCount}
          onValue={(v) => set({ mammogramCount: v })}
          suffix="exams"
        />
        <YesNo
          label="Thyroid ablation with radioactive iodine?"
          value={input.thyroidIodine}
          onChange={(v) => set({ thyroidIodine: v })}
        />
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <RadiationDoseResults result={result} />
    </div>
  );
}
