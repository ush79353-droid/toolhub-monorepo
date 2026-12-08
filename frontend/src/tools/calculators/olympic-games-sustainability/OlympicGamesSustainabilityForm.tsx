'use client';

import { OLYMPIC_GAMES } from './presets';
import type {
  OlympicGamesSustainabilityFieldErrors,
  OlympicGamesSustainabilityInput,
  OlympicGamesSustainabilityResult,
} from './types';
import type { OlympicGamesId } from './presets';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: OlympicGamesSustainabilityInput;
  errors: OlympicGamesSustainabilityFieldErrors;
  result: OlympicGamesSustainabilityResult | null;
  onChange: (input: OlympicGamesSustainabilityInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function ScoreRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">/ 100</span>
      </div>
    </div>
  );
}

export function OlympicGamesSustainabilityForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Olympic Games Year
        </p>
        <div>
          <label className={labelClass} htmlFor="ogs-games">
            Select the Olympic Games
          </label>
          <select
            id="ogs-games"
            className={selectClass}
            value={input.gamesId}
            onChange={(e) =>
              onChange({
                gamesId: e.target.value as OlympicGamesId | '',
              })
            }
          >
            <option value="">Select</option>
            {OLYMPIC_GAMES.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
          <FieldError message={errors.gamesId} />
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">
            {result.season === 'summer' ? 'Summer' : 'Winter'} Olympic Games
          </p>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Sustainability outputs
        </p>
        <p className="text-xs text-muted-foreground">
          Scores of 0–100 follow the Olympic Sustainability Model (0 = not
          sustainable, 100 = very sustainable).
        </p>
        <ScoreRow
          label="Social score"
          value={result ? String(result.socialScore) : '—'}
        />
        <ScoreRow
          label="Ecological score"
          value={result ? String(result.ecologicalScore) : '—'}
        />
        <ScoreRow
          label="Economical score"
          value={result ? String(result.economicalScore) : '—'}
        />
        <ScoreRow
          label="Total sustainability score"
          value={result ? String(result.totalScore) : '—'}
        />
        {result ? (
          <p className="text-sm text-accent">{result.interpretation}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {result?.disclaimer ??
            'This is only one conceptual model for Olympic sustainability. Outcomes may not match real-world impact.'}
        </p>
      </div>
    </div>
  );
}
