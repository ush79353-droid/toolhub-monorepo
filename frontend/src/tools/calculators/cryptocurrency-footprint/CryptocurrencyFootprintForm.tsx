'use client';

import { METALS, MINERS, MODES, REGIONS } from './presets';
import type {
  CryptocurrencyFootprintFieldErrors,
  CryptocurrencyFootprintInput,
  CryptocurrencyFootprintResult,
  FootprintMode,
  MetalId,
  MinerId,
  RegionId,
  SnapshotYear,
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
  input: CryptocurrencyFootprintInput;
  errors: CryptocurrencyFootprintFieldErrors;
  result: CryptocurrencyFootprintResult | null;
  onChange: (input: CryptocurrencyFootprintInput) => void;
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
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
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

export function CryptocurrencyFootprintForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CryptocurrencyFootprintInput>) =>
    onChange({ ...input, ...patch });

  const onMiner = (id: MinerId | '') => {
    const m = MINERS.find((x) => x.id === id);
    if (!m) {
      set({ minerId: id });
      return;
    }
    const price = input.year === 2018 ? m.ep2018 : m.ep2021;
    set({ minerId: id, exchangePrice: String(price) });
  };

  const onYear = (year: SnapshotYear) => {
    const m = MINERS.find((x) => x.id === input.minerId);
    const metal = METALS.find((x) => x.id === input.metalId);
    set({
      year,
      exchangePrice: m
        ? String(year === 2018 ? m.ep2018 : m.ep2021)
        : input.exchangePrice,
      marketPrice: metal
        ? String(year === 2018 ? metal.b2018 : metal.b2021)
        : input.marketPrice,
    });
  };

  const onMetal = (id: MetalId | '') => {
    const metal = METALS.find((x) => x.id === id);
    if (!metal) {
      set({ metalId: id });
      return;
    }
    const price = input.year === 2018 ? metal.b2018 : metal.b2021;
    set({ metalId: id, marketPrice: String(price) });
  };

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="cfp-mode">
            I want to investigate the…
          </label>
          <select
            id="cfp-mode"
            className={selectClass}
            value={input.mode}
            onChange={(e) => set({ mode: e.target.value as FootprintMode })}
          >
            {MODES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="cfp-miner">
            Cryptocurrency / network
          </label>
          <select
            id="cfp-miner"
            className={selectClass}
            value={input.minerId}
            onChange={(e) => onMiner(e.target.value as MinerId | '')}
          >
            <option value="">Select network</option>
            {MINERS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="cfp-year">
            Data year (snapshot)
          </label>
          <select
            id="cfp-year"
            className={selectClass}
            value={input.year}
            onChange={(e) => onYear(Number(e.target.value) as SnapshotYear)}
          >
            <option value={2021}>2021</option>
            <option value={2018}>2018</option>
          </select>
        </div>

        <Num
          id="cfp-ep"
          label="Exchange price"
          value={input.exchangePrice}
          unit="$/coin"
          onChange={(v) => set({ exchangePrice: v })}
        />

        <div>
          <label className={labelClass} htmlFor="cfp-metal">
            Comparison metal
          </label>
          <select
            id="cfp-metal"
            className={selectClass}
            value={input.metalId}
            onChange={(e) => onMetal(e.target.value as MetalId | '')}
          >
            <option value="">Select metal</option>
            {METALS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <Num
          id="cfp-mp"
          label="Metal market price"
          value={input.marketPrice}
          unit="$/kg"
          onChange={(v) => set({ marketPrice: v })}
        />

        {input.mode !== 'energy' ? (
          <>
            <div>
              <label className={labelClass} htmlFor="cfp-region">
                Electricity / SCC region
              </label>
              <select
                id="cfp-region"
                className={selectClass}
                value={input.regionId}
                onChange={(e) =>
                  set({ regionId: e.target.value as RegionId | '' })
                }
              >
                {REGIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
            {input.mode === 'climate' ? (
              <Num
                id="cfp-days"
                label="Mining duration"
                value={input.miningDurationDays}
                unit="days"
                onChange={(v) => set({ miningDurationDays: v })}
              />
            ) : null}
          </>
        ) : null}
      </div>

      {result ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">
            Results ({result.year} snapshot)
          </p>
          {result.mode === 'energy' ? (
            <>
              <Readout
                label={`${result.networkLabel} energy per US$1`}
                value={String(result.energyCryptoKwhPerDollar)}
                unit="kWh/$"
              />
              <Readout
                label={`${result.metalName} energy per US$1`}
                value={String(result.energyMetalKwhPerDollar)}
                unit="kWh/$"
              />
              <Readout
                label="Energy ratio (crypto : metal)"
                value={`${result.energyRatio}`}
                unit=":1"
              />
              <Readout
                label="Household power equivalent"
                value={String(result.householdHours)}
                unit="hours"
              />
            </>
          ) : null}
          {result.mode === 'carbon' && result.co2CryptoPerDollar != null ? (
            <>
              <Readout
                label="Crypto CO₂ per US$1"
                value={String(result.co2CryptoPerDollar)}
                unit="kg/$"
              />
              <Readout
                label="Metal CO₂ per US$1"
                value={String(result.co2MetalPerDollar)}
                unit="kg/$"
              />
              <Readout
                label="CO₂ ratio"
                value={String(result.co2Ratio)}
                unit=":1"
              />
            </>
          ) : null}
          {result.mode === 'climate' &&
          result.climateDamagePerDollar != null ? (
            <Readout
              label="Climate damage per US$1 mined"
              value={String(result.climateDamagePerDollar)}
              unit="$/$"
            />
          ) : null}
          <p className="text-sm text-accent">{result.interpretation}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : null}

      <FieldError message={errors.form} />
    </div>
  );
}
