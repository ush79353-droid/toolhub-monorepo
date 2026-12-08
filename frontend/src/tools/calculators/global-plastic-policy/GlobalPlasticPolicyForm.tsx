'use client';

import { POLICIES, REGIONS } from './presets';
import type {
  GlobalPlasticPolicyFieldErrors,
  GlobalPlasticPolicyInput,
  GlobalPlasticPolicyResult,
  PolicyId,
  RegionId,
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
  input: GlobalPlasticPolicyInput;
  errors: GlobalPlasticPolicyFieldErrors;
  result: GlobalPlasticPolicyResult | null;
  onChange: (input: GlobalPlasticPolicyInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function GlobalPlasticPolicyForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<GlobalPlasticPolicyInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Global Plastic Data
        </p>
        <div>
          <label className={labelClass} htmlFor="gpp-region">
            Region
          </label>
          <select
            id="gpp-region"
            className={selectClass}
            value={input.regionId}
            onChange={(e) =>
              set({ regionId: e.target.value as RegionId | '' })
            }
          >
            <option value="">Select</option>
            {REGIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className={labelClass}>Waste generated</p>
          <div className={readClass}>
            <span className="flex-1">
              {result ? result.wasteGeneratedMt : '—'}
            </span>
            <span className="text-xs text-muted-foreground">Mt/year</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Apply Plastic Policy</legend>
          <div className="flex flex-col gap-2 text-sm text-accent">
            {POLICIES.map((p) => (
              <label key={p.id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="gpp-policy"
                  checked={!input.useCustom && input.policyId === p.id}
                  onChange={() =>
                    set({ policyId: p.id as PolicyId, useCustom: false })
                  }
                />
                {p.name}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.useCustom}
            onChange={(e) => set({ useCustom: e.target.checked })}
          />
          Customize policy cut %
        </label>
        {input.useCustom ? (
          <div>
            <label className={labelClass} htmlFor="gpp-custom">
              Custom waste cut
            </label>
            <div className={shellClass}>
              <input
                id="gpp-custom"
                className={inputClass}
                inputMode="decimal"
                value={input.customCutPercent}
                onChange={(e) => set({ customCutPercent: e.target.value })}
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                %
              </span>
            </div>
          </div>
        ) : null}
      </div>

      {result ? (
        <div className={sectionClass}>
          <div>
            <p className={labelClass}>Waste after policy</p>
            <div className={readClass}>
              <span className="flex-1">{result.wasteAfterMt}</span>
              <span className="text-xs text-muted-foreground">Mt/year</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>CO₂ avoided</p>
            <div className={readClass}>
              <span className="flex-1">{result.co2AvoidedMt}</span>
              <span className="text-xs text-muted-foreground">Mt</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Ocean plastics avoided</p>
            <div className={readClass}>
              <span className="flex-1">
                {result.oceanTonnesAvoided.toLocaleString()}
              </span>
              <span className="text-xs text-muted-foreground">t</span>
            </div>
          </div>
          <p className="text-sm text-accent">{result.interpretation}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : null}

      <FieldError message={errors.form} />
    </div>
  );
}
