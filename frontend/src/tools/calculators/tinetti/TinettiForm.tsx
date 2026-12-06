'use client';

import { BALANCE_ITEMS, GAIT_ITEMS } from './calculation';
import { TinettiResults } from './TinettiResults';
import type {
  TinettiFieldErrors,
  TinettiInput,
  TinettiResult,
} from './types';

const legendClass = 'mb-2 block text-[13px] font-medium text-accent';
const optionClass =
  'flex items-start gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';
const sectionSummary =
  'cursor-pointer list-none px-4 py-3 text-[13px] font-semibold text-accent [&::-webkit-details-marker]:hidden';

function ItemGroup({
  input,
  onChange,
}: {
  input: TinettiInput;
  onChange: (input: TinettiInput) => void;
}) {
  const renderSection = (
    title: string,
    items: typeof BALANCE_ITEMS,
    namePrefix: string,
  ) => (
    <details open className="rounded-xl border border-border bg-white shadow-sm">
      <summary className={sectionSummary}>{title}</summary>
      <div className="space-y-4 border-t border-border px-4 py-3">
        {items.map((item) => (
          <fieldset key={item.field} className="last:mb-0">
            <legend className={legendClass}>{item.legend}</legend>
            <div className="space-y-2">
              {item.options.map((opt) => (
                <label key={opt.value} className={optionClass}>
                  <input
                    type="radio"
                    className="mt-1 accent-[var(--accent)]"
                    name={`${namePrefix}-${item.field}`}
                    checked={input[item.field] === opt.value}
                    onChange={() =>
                      onChange({ ...input, [item.field]: opt.value })
                    }
                  />
                  <span>
                    {opt.label}{' '}
                    <span className="text-muted-foreground">
                      (Points: {opt.value})
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    </details>
  );

  return (
    <div className="space-y-4">
      {renderSection('Balance', BALANCE_ITEMS, 'balance')}
      {renderSection('Gait', GAIT_ITEMS, 'gait')}
    </div>
  );
}

interface Props {
  input: TinettiInput;
  errors: TinettiFieldErrors;
  result: TinettiResult | null;
  answeredCount: number;
  onChange: (input: TinettiInput) => void;
}

export function TinettiForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Tinetti Performance-Oriented Mobility Assessment (POMA). Score observed
        balance and gait items during a qualified clinical walk-through. Nothing
        you select is stored or encoded in share links.
      </p>

      <ItemGroup input={input} onChange={onChange} />

      {errors.form ? (
        <p className="text-xs text-muted-foreground" role="status">
          {errors.form}
        </p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/25 p-4">
        <TinettiResults result={result} answeredCount={answeredCount} />
      </div>
    </div>
  );
}