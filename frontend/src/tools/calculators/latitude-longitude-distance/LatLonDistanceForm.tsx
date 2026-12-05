'use client';

import type { ReactNode } from 'react';
import {
  DISTANCE_UNITS,
  GUIDANCE_NOTE,
  type CoordinateFormat,
  type DistanceUnit,
  type LatHemisphere,
  type LatLonDistanceFieldErrors,
  type LatLonDistanceInput,
  type LatLonDistanceResult,
  type LonHemisphere,
  type PointDms,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function DecimalPoint({
  prefix,
  lat,
  lon,
  latError,
  lonError,
  onLat,
  onLon,
}: {
  prefix: string;
  lat: string;
  lon: string;
  latError?: string;
  lonError?: string;
  onLat: (v: string) => void;
  onLon: (v: string) => void;
}) {
  return (
    <>
      <div>
        <label className={labelClass} htmlFor={`${prefix}-lat`}>
          Latitude
        </label>
        <div className="relative">
          <input
            id={`${prefix}-lat`}
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-12`}
            value={lat}
            onChange={(e) => onLat(e.target.value)}
            aria-invalid={Boolean(latError)}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            deg
          </span>
        </div>
        <FieldError message={latError} />
      </div>
      <div>
        <label className={labelClass} htmlFor={`${prefix}-lon`}>
          Longitude
        </label>
        <div className="relative">
          <input
            id={`${prefix}-lon`}
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-12`}
            value={lon}
            onChange={(e) => onLon(e.target.value)}
            aria-invalid={Boolean(lonError)}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            deg
          </span>
        </div>
        <FieldError message={lonError} />
      </div>
    </>
  );
}

function DmsPoint({
  prefix,
  dms,
  errors,
  onChange,
}: {
  prefix: 'a' | 'b';
  dms: PointDms;
  errors: LatLonDistanceFieldErrors;
  onChange: (next: PointDms) => void;
}) {
  const set = (patch: Partial<PointDms>) => onChange({ ...dms, ...patch });
  const degKey = prefix === 'a' ? errors.aLatDeg : errors.bLatDeg;
  const minKey = prefix === 'a' ? errors.aLatMin : errors.bLatMin;
  const secKey = prefix === 'a' ? errors.aLatSec : errors.bLatSec;
  const lonDegKey = prefix === 'a' ? errors.aLonDeg : errors.bLonDeg;
  const lonMinKey = prefix === 'a' ? errors.aLonMin : errors.bLonMin;
  const lonSecKey = prefix === 'a' ? errors.aLonSec : errors.bLonSec;
  const latErr = prefix === 'a' ? errors.aLat : errors.bLat;
  const lonErr = prefix === 'a' ? errors.aLon : errors.bLon;

  return (
    <>
      <p className="text-xs font-medium text-muted-foreground">Latitude</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <input
          aria-label={`${prefix} latitude degrees`}
          className={inputClass}
          inputMode="decimal"
          placeholder="°"
          value={dms.latDeg}
          onChange={(e) => set({ latDeg: e.target.value })}
        />
        <input
          aria-label={`${prefix} latitude minutes`}
          className={inputClass}
          inputMode="decimal"
          placeholder="′"
          value={dms.latMin}
          onChange={(e) => set({ latMin: e.target.value })}
        />
        <input
          aria-label={`${prefix} latitude seconds`}
          className={inputClass}
          inputMode="decimal"
          placeholder="″"
          value={dms.latSec}
          onChange={(e) => set({ latSec: e.target.value })}
        />
        <select
          className={selectClass}
          value={dms.latHem}
          aria-label={`${prefix} latitude hemisphere`}
          onChange={(e) => set({ latHem: e.target.value as LatHemisphere })}
        >
          <option value="N">N</option>
          <option value="S">S</option>
        </select>
      </div>
      <FieldError message={degKey ?? minKey ?? secKey ?? latErr} />

      <p className="text-xs font-medium text-muted-foreground">Longitude</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <input
          aria-label={`${prefix} longitude degrees`}
          className={inputClass}
          inputMode="decimal"
          placeholder="°"
          value={dms.lonDeg}
          onChange={(e) => set({ lonDeg: e.target.value })}
        />
        <input
          aria-label={`${prefix} longitude minutes`}
          className={inputClass}
          inputMode="decimal"
          placeholder="′"
          value={dms.lonMin}
          onChange={(e) => set({ lonMin: e.target.value })}
        />
        <input
          aria-label={`${prefix} longitude seconds`}
          className={inputClass}
          inputMode="decimal"
          placeholder="″"
          value={dms.lonSec}
          onChange={(e) => set({ lonSec: e.target.value })}
        />
        <select
          className={selectClass}
          value={dms.lonHem}
          aria-label={`${prefix} longitude hemisphere`}
          onChange={(e) => set({ lonHem: e.target.value as LonHemisphere })}
        >
          <option value="E">E</option>
          <option value="W">W</option>
        </select>
      </div>
      <FieldError message={lonDegKey ?? lonMinKey ?? lonSecKey ?? lonErr} />
    </>
  );
}

interface Props {
  input: LatLonDistanceInput;
  errors: LatLonDistanceFieldErrors;
  result: LatLonDistanceResult | null;
  sectionOpen: {
    format: boolean;
    pointA: boolean;
    pointB: boolean;
    distance: boolean;
  };
  onChange: (next: LatLonDistanceInput) => void;
  onFormatChange: (format: CoordinateFormat) => void;
  onSectionToggle: (
    key: 'format' | 'pointA' | 'pointB' | 'distance'
  ) => void;
}

export function LatLonDistanceForm({
  input,
  errors,
  result,
  sectionOpen,
  onChange,
  onFormatChange,
  onSectionToggle,
}: Props) {
  const set = (patch: Partial<LatLonDistanceInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Coordinates in"
        open={sectionOpen.format}
        onToggle={() => onSectionToggle('format')}
      >
        <fieldset className="space-y-2">
          <legend className="sr-only">Coordinate format</legend>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="ll-format"
              checked={input.format === 'degrees'}
              onChange={() => onFormatChange('degrees')}
            />
            Degrees
          </label>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="ll-format"
              checked={input.format === 'dms'}
              onChange={() => onFormatChange('dms')}
            />
            Degrees/minutes/seconds
          </label>
        </fieldset>
      </Section>

      <Section
        title="Point A coordinates"
        open={sectionOpen.pointA}
        onToggle={() => onSectionToggle('pointA')}
      >
        {input.format === 'degrees' ? (
          <DecimalPoint
            prefix="lla"
            lat={input.aLat}
            lon={input.aLon}
            latError={errors.aLat}
            lonError={errors.aLon}
            onLat={(v) => set({ aLat: v })}
            onLon={(v) => set({ aLon: v })}
          />
        ) : (
          <DmsPoint
            prefix="a"
            dms={input.aDms}
            errors={errors}
            onChange={(aDms) => set({ aDms })}
          />
        )}
      </Section>

      <Section
        title="Point B coordinates"
        open={sectionOpen.pointB}
        onToggle={() => onSectionToggle('pointB')}
      >
        {input.format === 'degrees' ? (
          <DecimalPoint
            prefix="llb"
            lat={input.bLat}
            lon={input.bLon}
            latError={errors.bLat}
            lonError={errors.bLon}
            onLat={(v) => set({ bLat: v })}
            onLon={(v) => set({ bLon: v })}
          />
        ) : (
          <DmsPoint
            prefix="b"
            dms={input.bDms}
            errors={errors}
            onChange={(bDms) => set({ bDms })}
          />
        )}
      </Section>

      <Section
        title="Distance between the coordinates"
        open={sectionOpen.distance}
        onToggle={() => onSectionToggle('distance')}
      >
        <div>
          <label className={labelClass} htmlFor="ll-unit">
            Distance unit
          </label>
          <select
            id="ll-unit"
            className={selectClass}
            value={input.distanceUnit}
            onChange={(e) =>
              set({ distanceUnit: e.target.value as DistanceUnit })
            }
          >
            {DISTANCE_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        {result ? (
          <div className="space-y-2">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Great-circle distance</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
                {result.distanceFormatted}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                ≈ {result.distanceKm.toFixed(2)} km (R = 6371.0088 km)
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              A: {result.aFormatted}
              <br />
              B: {result.bFormatted}
            </p>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter valid coordinates for both points to see the distance.
            </p>
          </div>
        )}
      </Section>
    </div>
  );
}
