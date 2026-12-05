'use client';

import {
  GUIDANCE_NOTE,
  type AntipodeFieldErrors,
  type AntipodeInput,
  type AntipodeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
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

interface Props {
  input: AntipodeInput;
  errors: AntipodeFieldErrors;
  result: AntipodeResult | null;
  onChange: (next: AntipodeInput) => void;
}

export function AntipodeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AntipodeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="ap-lat">
          Latitude
        </label>
        <div className="relative">
          <input
            id="ap-lat"
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-12`}
            placeholder="e.g. 40"
            value={input.latitude}
            onChange={(e) => set({ latitude: e.target.value })}
            aria-invalid={Boolean(errors.latitude)}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            deg
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Enter the latitude of the geographical point (−90 to 90).
        </p>
        <FieldError message={errors.latitude} />
      </div>

      <div>
        <label className={labelClass} htmlFor="ap-lon">
          Longitude
        </label>
        <div className="relative">
          <input
            id="ap-lon"
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-12`}
            placeholder="e.g. 30"
            value={input.longitude}
            onChange={(e) => set({ longitude: e.target.value })}
            aria-invalid={Boolean(errors.longitude)}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            deg
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Enter the longitude of the geographical point (−180 to 180).
        </p>
        <FieldError message={errors.longitude} />
      </div>

      <div>
        <p className={labelClass}>Antipode</p>
        {result ? (
          <div className="space-y-2">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Original</p>
              <p className="mt-0.5 tabular-nums text-accent">
                {result.originalDirectional}
              </p>
              <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                {result.latitudeFormatted}, {result.longitudeFormatted}
              </p>
            </div>
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Antipode latitude</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
                {result.antipodeLatitudeFormatted}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatLatOnly(result.antipodeLatitude)}
              </p>
            </div>
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Antipode longitude</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
                {result.antipodeLongitudeFormatted}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatLonOnly(result.antipodeLongitude)}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              Antipode: {result.antipodeDirectional}
            </p>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter valid latitude and longitude to see antipodal coordinates.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function formatLatOnly(lat: number): string {
  if (lat === 0) return 'Equator';
  return lat > 0 ? 'Northern Hemisphere' : 'Southern Hemisphere';
}

function formatLonOnly(lon: number): string {
  if (lon === 0) return 'Prime Meridian';
  if (Math.abs(lon) === 180) return 'Antimeridian';
  return lon > 0 ? 'East of Greenwich' : 'West of Greenwich';
}
