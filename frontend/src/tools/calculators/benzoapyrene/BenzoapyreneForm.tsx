'use client';

import { BAP_CITIES, findCity } from './cities';
import type {
  BenzoapyreneFieldErrors,
  BenzoapyreneInput,
  BenzoapyreneResult,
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
  input: BenzoapyreneInput;
  errors: BenzoapyreneFieldErrors;
  result: BenzoapyreneResult | null;
  onChange: (input: BenzoapyreneInput) => void;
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

export function BenzoapyreneForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<BenzoapyreneInput>) =>
    onChange({ ...input, ...patch });

  const setCity = (cityId: string) => {
    const city = findCity(cityId);
    set({
      cityId,
      outdoorBapNgM3: city ? String(city.bapNgM3) : input.outdoorBapNgM3,
    });
  };

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="bap-city">
            Location
          </label>
          <select
            id="bap-city"
            className={selectClass}
            value={input.cityId}
            onChange={(e) => setCity(e.target.value)}
          >
            {BAP_CITIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <Num
          id="bap-conc"
          label="B[a]P concentration"
          value={input.outdoorBapNgM3}
          unit="ng/m³"
          onChange={(outdoorBapNgM3) => set({ outdoorBapNgM3 })}
        />
        <Num
          id="bap-out"
          label="Time spent outside"
          value={input.timeOutdoorsHrs}
          unit="hrs/day"
          onChange={(timeOutdoorsHrs) => set({ timeOutdoorsHrs })}
        />
        <Num
          id="bap-air"
          label="Total air inhaled"
          value={input.totalAirM3Day}
          unit="m³/day"
          onChange={(totalAirM3Day) => set({ totalAirM3Day })}
        />
        <Num
          id="bap-mod"
          label="Indoors B[a]P reduction"
          value={input.indoorsModifierPct}
          unit="%"
          onChange={(indoorsModifierPct) => set({ indoorsModifierPct })}
        />
      </div>

      <div className={sectionClass}>
        <Readout
          label="Total B[a]P inhaled"
          value={result ? String(result.bapInhaledNgYear) : '—'}
          unit="ng/yr"
        />
        <Readout
          label="B[a]P concentration in cigarette"
          value={result ? String(result.mainstreamNgPerCigarette) : '—'}
          unit="ng/cigarette"
        />
        <Readout
          label="Cigarette equivalence"
          value={result ? String(result.cigaretteEquivalencePerYear) : '—'}
          unit="/yr"
        />
      </div>

      {result ? (
        <div className="space-y-1 text-xs text-muted-foreground">
          <p>
            EU ambient air note: B[a]P below 1 ng/m³ — currently{' '}
            {result.belowEu1 ? 'below' : 'not below'} 1 ng/m³.
          </p>
          <p>
            WHO risk note: below ~0.12 ng/m³ for ~1 in 100,000 additional
            lifetime lung-cancer risk — currently{' '}
            {result.belowWho012 ? 'below' : 'not below'} 0.12 ng/m³.
          </p>
          <p>
            City pollutant snapshot (Omni): NO₂ {result.no2UgM3} μg/m³ (ref 40),
            PM₁₀ {result.pm10UgM3} μg/m³ (daily ref 50), PM₂.₅ {result.pm25UgM3}{' '}
            μg/m³ (annual ref 25).
          </p>
        </div>
      ) : null}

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
