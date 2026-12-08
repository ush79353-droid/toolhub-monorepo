'use client';

import {
  AREA_RATES,
  VESSELS,
  type CleanupMode,
  type CigaretteButtsFieldErrors,
  type CigaretteButtsInput,
  type CigaretteButtsResult,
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
  input: CigaretteButtsInput;
  errors: CigaretteButtsFieldErrors;
  result: CigaretteButtsResult | null;
  onChange: (input: CigaretteButtsInput) => void;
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
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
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

export function CigaretteButtsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CigaretteButtsInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>
            Will you clean up only once or regularly?
          </legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            {(
              [
                ['regular', 'regularly'],
                ['once', 'only once'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="cb-mode"
                  checked={input.mode === id}
                  onChange={() => set({ mode: id as CleanupMode })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <Num
          id="cb-people"
          label="Number of participants"
          value={input.participants}
          unit=""
          onChange={(participants) => set({ participants })}
        />
        <Num
          id="cb-time"
          label="Time cleaning"
          value={input.timeMinutes}
          unit="min"
          onChange={(timeMinutes) => set({ timeMinutes })}
        />
        {input.mode === 'regular' ? (
          <Num
            id="cb-freq"
            label="How often will you clean up?"
            value={input.frequencyPerWeek}
            unit="/week"
            onChange={(frequencyPerWeek) => set({ frequencyPerWeek })}
          />
        ) : null}
        <div>
          <label className={labelClass} htmlFor="cb-area">
            Area
          </label>
          <select
            id="cb-area"
            className={selectClass}
            value={input.areaId}
            onChange={(e) => set({ areaId: e.target.value })}
          >
            {AREA_RATES.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="cb-vessel">
            I&apos;ll collect butts into…
          </label>
          <select
            id="cb-vessel"
            className={selectClass}
            value={input.vesselId}
            onChange={(e) => set({ vesselId: e.target.value })}
          >
            {VESSELS.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>
        {input.vesselId === 'custom' ? (
          <Num
            id="cb-custom"
            label="Custom vessel volume"
            value={input.customVesselL}
            unit="L"
            onChange={(customVesselL) => set({ customVesselL })}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <Readout
          label="Butts collected"
          value={result ? String(result.buttsCollected) : '—'}
          unit={result?.periodLabel ?? ''}
        />
        <Readout
          label="Containers filled"
          value={result ? String(result.containersFilled) : '—'}
          unit={result?.periodLabel ?? ''}
        />
        <Readout
          label="Ocean water contamination proxy avoided"
          value={result ? String(result.waterSavedL) : '—'}
          unit="L"
        />
        <Readout
          label="Plastic litter prevented"
          value={result ? String(result.plasticPreventedKg) : '—'}
          unit="kg"
        />
        <Readout
          label="Children hospitalization proxy"
          value={result ? String(result.childrenHospitalizationProxy) : '—'}
          unit=""
        />
        <Readout
          label="Dogs fatal-poison proxy"
          value={result ? String(result.dogsFatalProxy) : '—'}
          unit=""
        />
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
