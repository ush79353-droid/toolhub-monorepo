'use client';

import { Button } from '@/components/ui/button';
import { LocationAutocomplete } from './LocationAutocomplete';
import { MileageMap } from './MileageMap';
import type {
  MileageFieldErrors,
  MileageInput,
  MileageResult,
} from './types';

const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const btnGreen = 'bg-emerald-600 text-white hover:bg-emerald-700';

interface Props {
  input: MileageInput;
  errors: MileageFieldErrors;
  result: MileageResult | null;
  loading: boolean;
  onChange: (next: MileageInput) => void;
  onSwap: () => void;
  onCalculate: () => void;
  onClear: () => void;
  onSelectRoute: (index: number) => void;
}

export function MileageForm({
  input,
  errors,
  result,
  loading,
  onChange,
  onSwap,
  onCalculate,
  onClear,
  onSelectRoute,
}: Props) {
  const selected = result?.routes[result.selectedIndex] ?? null;

  return (
    <div className="space-y-4">
      <div className={panelClass}>
        {errors.form ? (
          <p className="text-xs text-destructive" role="alert">
            {errors.form}
          </p>
        ) : null}

        <LocationAutocomplete
          id="mileage-from"
          label="From"
          placeholder="Enter starting location"
          query={input.fromQuery}
          place={input.fromPlace}
          error={errors.from}
          onQueryChange={(fromQuery) => onChange({ ...input, fromQuery })}
          onPlaceChange={(fromPlace) => onChange({ ...input, fromPlace })}
        />

        <div className="flex justify-center">
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label="Swap From and To"
            onClick={onSwap}
          >
            ↕ Swap
          </Button>
        </div>

        <LocationAutocomplete
          id="mileage-to"
          label="To"
          placeholder="Enter destination"
          query={input.toQuery}
          place={input.toPlace}
          error={errors.to}
          onQueryChange={(toQuery) => onChange({ ...input, toQuery })}
          onPlaceChange={(toPlace) => onChange({ ...input, toPlace })}
        />

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className={btnGreen}
            disabled={loading}
            onClick={onCalculate}
          >
            {loading ? 'Calculating route…' : 'Get Mileage & Driving Time'}
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear
          </Button>
        </div>
      </div>

      {result && selected ? (
        <div className="space-y-4" id="mileage-results">
          <h3 className="text-base font-semibold text-sky-800">
            Mileage Calculation Results
          </h3>
          <div className={outClass}>
            <p className="text-xs text-muted-foreground">Starting Location</p>
            <p className="font-medium">{result.fromLabel}</p>
            <p className="mt-3 text-xs text-muted-foreground">Destination</p>
            <p className="font-medium">{result.toLabel}</p>
            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Total Driving Distance
            </p>
            <p className="text-3xl font-semibold tabular-nums">
              {selected.miles.toFixed(1)} miles
            </p>
            <p className="text-lg tabular-nums text-muted-foreground">
              {selected.kilometers.toFixed(1)} km
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Estimated Driving Time
            </p>
            <p className="text-xl font-semibold">{selected.durationLabel}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Route: {selected.summary}
            </p>
          </div>

          {result.routes.length > 1 ? (
            <div className="space-y-2">
              <p className="text-sm font-semibold text-accent">
                Alternative routes ({result.routes.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {result.routes.map((r, i) => (
                  <button
                    key={`${r.summary}-${i}`}
                    type="button"
                    className={`rounded-lg border px-3 py-2 text-left text-xs ${
                      i === result.selectedIndex
                        ? 'border-sky-700 bg-sky-50 text-sky-900'
                        : 'border-border bg-white text-accent hover:bg-muted/40'
                    }`}
                    onClick={() => onSelectRoute(i)}
                  >
                    <span className="font-medium">Route {i + 1}</span>
                    <br />
                    {r.miles.toFixed(1)} mi · {r.durationLabel}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <MileageMap result={result} />
          <p className="text-xs text-muted-foreground">{result.attribution}</p>
        </div>
      ) : null}
    </div>
  );
}
