'use client';

import type {
  AltTreeType,
  BoughtTreeType,
  BuildTreeType,
  ChristmasTreeFootprintFieldErrors,
  ChristmasTreeFootprintInput,
  ChristmasTreeFootprintResult,
  DesireMode,
  DriveMode,
  EndOfLife,
  EngineKind,
  EngineYearKey,
  PlasticSource,
  ShipLocation,
  TreeSizeKey,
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
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: ChristmasTreeFootprintInput;
  errors: ChristmasTreeFootprintFieldErrors;
  result: ChristmasTreeFootprintResult | null;
  onChange: (input: ChristmasTreeFootprintInput) => void;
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
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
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
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

const SIZE_OPTS: { value: TreeSizeKey; label: string }[] = [
  { value: 'small', label: 'Small (4 ft / 1.2 m)' },
  { value: 'medium', label: 'Medium (7 ft / 2.13 m)' },
  { value: 'tall', label: 'Tall (12 ft / 3.66 m)' },
  { value: 'custom', label: 'Custom' },
];

const DIY_SIZE_OPTS: { value: TreeSizeKey; label: string }[] = [
  { value: 'small', label: 'Small (≈0.48 m)' },
  { value: 'medium', label: 'Medium (≈0.76 m)' },
  { value: 'tall', label: 'Tall (≈1 m)' },
  { value: 'custom', label: 'Custom' },
];

const YEAR_OPTS = Object.keys(
  {
    '2000': 1,
    '2001': 1,
    '2002': 1,
    '2003': 1,
    '2004': 1,
    '2005': 1,
    '2006': 1,
    '2007': 1,
    '2008': 1,
    '2009': 1,
    '2010': 1,
    '2011': 1,
    '2012': 1,
    '2013': 1,
    '2014': 1,
    '2015': 1,
    '2016': 1,
  },
) as EngineYearKey[];

export function ChristmasTreeFootprintForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ChristmasTreeFootprintInput>) =>
    onChange({ ...input, ...patch });

  const showBoughtTransport = input.desire === 'buy';
  const showPlastic =
    input.desire === 'buy' && input.treeType === 'plastic';
  const showAltBought =
    input.desire === 'buy' &&
    (input.altType === 'natural' || input.altType === 'plastic');
  const showDiySize =
    input.desire === 'build' ||
    (input.desire === 'buy' &&
      input.altType !== 'natural' &&
      input.altType !== 'plastic');

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          What would you like to use our calculator for?
        </p>
        <div className="flex flex-wrap gap-3">
          {(
            [
              ['buy', 'Buy a tree'],
              ['build', 'Build a tree'],
            ] as const
          ).map(([v, label]) => (
            <label
              key={v}
              className="inline-flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="ctf-desire"
                checked={input.desire === v}
                onChange={() => set({ desire: v as DesireMode })}
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      {input.desire === 'buy' ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">
            Current Christmas tree
          </p>
          <div>
            <label className={labelClass} htmlFor="ctf-type">
              I&apos;m buying a…
            </label>
            <select
              id="ctf-type"
              className={selectClass}
              value={input.treeType}
              onChange={(e) =>
                set({ treeType: e.target.value as BoughtTreeType })
              }
            >
              <option value="natural">Natural tree</option>
              <option value="plastic">Plastic (PVC) tree</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="ctf-size">
              Tree size
            </label>
            <select
              id="ctf-size"
              className={selectClass}
              value={input.treeSize}
              onChange={(e) =>
                set({ treeSize: e.target.value as TreeSizeKey })
              }
            >
              {SIZE_OPTS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          {input.treeSize === 'custom' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Num
                id="ctf-h"
                label="Height"
                value={input.customHeightM}
                unit="m"
                onChange={(customHeightM) => set({ customHeightM })}
              />
              <Num
                id="ctf-w"
                label="Width"
                value={input.customWidthM}
                unit="m"
                onChange={(customWidthM) => set({ customWidthM })}
              />
              {input.treeType === 'plastic' ? (
                <Num
                  id="ctf-pkg"
                  label="Weight"
                  value={input.customPlasticKg}
                  unit="kg"
                  onChange={(customPlasticKg) => set({ customPlasticKg })}
                />
              ) : null}
            </div>
          ) : null}
          {!showPlastic ? (
            <Num
              id="ctf-src"
              label="Tree's source to shop"
              value={input.treeDistanceKm}
              unit="km"
              onChange={(treeDistanceKm) => set({ treeDistanceKm })}
            />
          ) : (
            <>
              <div>
                <label className={labelClass} htmlFor="ctf-psrc">
                  Where did your tree come from?
                </label>
                <select
                  id="ctf-psrc"
                  className={selectClass}
                  value={input.plasticSource}
                  onChange={(e) =>
                    set({ plasticSource: e.target.value as PlasticSource })
                  }
                >
                  <option value="china">Shipped from China</option>
                  <option value="local">Sourced locally</option>
                </select>
              </div>
              {input.plasticSource === 'china' ? (
                <div>
                  <label className={labelClass} htmlFor="ctf-ship">
                    Delivery location
                  </label>
                  <select
                    id="ctf-ship"
                    className={selectClass}
                    value={input.shipLocation}
                    onChange={(e) =>
                      set({ shipLocation: e.target.value as ShipLocation })
                    }
                  >
                    <option value="usa">USA</option>
                    <option value="australia">Australia</option>
                    <option value="canada">Canada</option>
                    <option value="uk">UK</option>
                    <option value="custom">Custom distances</option>
                  </select>
                </div>
              ) : null}
              {input.plasticSource === 'china' &&
              input.shipLocation === 'custom' ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <Num
                    id="ctf-ocean"
                    label="Ocean distance"
                    value={input.customOceanKm}
                    unit="km"
                    onChange={(customOceanKm) => set({ customOceanKm })}
                  />
                  <Num
                    id="ctf-train"
                    label="Train distance"
                    value={input.customTrainKm}
                    unit="km"
                    onChange={(customTrainKm) => set({ customTrainKm })}
                  />
                </div>
              ) : null}
              <label className="inline-flex items-center gap-2 text-sm text-accent">
                <input
                  type="checkbox"
                  checked={input.reuseNextYear}
                  onChange={(e) => set({ reuseNextYear: e.target.checked })}
                />
                Keep / reuse this tree next year
              </label>
            </>
          )}
        </div>
      ) : (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">Build a tree</p>
          <div>
            <label className={labelClass} htmlFor="ctf-build">
              Tree type
            </label>
            <select
              id="ctf-build"
              className={selectClass}
              value={input.buildType}
              onChange={(e) =>
                set({ buildType: e.target.value as BuildTreeType })
              }
            >
              <option value="book">Book tree</option>
              <option value="can">Can tree</option>
              <option value="floating">Floating tree</option>
              <option value="cardboard">Cardboard tree</option>
              <option value="succulent">Succulent tree</option>
            </select>
          </div>
        </div>
      )}

      {showBoughtTransport ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">Pickup &amp; end of life</p>
          <div className="flex flex-wrap gap-3">
            {(
              [
                ['drive', "I'll drive to pick up my tree"],
                ['walk', 'I can walk or use a cargo bike'],
              ] as const
            ).map(([v, label]) => (
              <label
                key={v}
                className="inline-flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="ctf-drive"
                  checked={input.drive === v}
                  onChange={() => set({ drive: v as DriveMode })}
                />
                {label}
              </label>
            ))}
          </div>
          {input.drive === 'drive' ? (
            <>
              <Num
                id="ctf-pick"
                label="How far?"
                value={input.pickupDistanceKm}
                unit="km"
                onChange={(pickupDistanceKm) => set({ pickupDistanceKm })}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="ctf-eng">
                    Engine type
                  </label>
                  <select
                    id="ctf-eng"
                    className={selectClass}
                    value={input.engineType}
                    onChange={(e) =>
                      set({ engineType: e.target.value as EngineKind })
                    }
                  >
                    <option value="petrol">Petrol</option>
                    <option value="diesel">Diesel</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="ctf-year">
                    Year
                  </label>
                  <select
                    id="ctf-year"
                    className={selectClass}
                    value={input.engineYear}
                    onChange={(e) =>
                      set({ engineYear: e.target.value as EngineYearKey })
                    }
                  >
                    {YEAR_OPTS.map((y) => (
                      <option key={y} value={y}>
                        {y === '2000'
                          ? '2000 or older'
                          : y === '2016'
                            ? '2016 or newer'
                            : y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          ) : null}
          {input.treeType === 'natural' ? (
            <>
              <div>
                <label className={labelClass} htmlFor="ctf-eol">
                  Tree end-of-life
                </label>
                <select
                  id="ctf-eol"
                  className={selectClass}
                  value={input.endOfLife}
                  onChange={(e) =>
                    set({ endOfLife: e.target.value as EndOfLife })
                  }
                >
                  <option value="landfill">In the landfill</option>
                  <option value="burned">Burned for energy</option>
                  <option value="elephants">Fed to elephants</option>
                  <option value="replanted">Replanted for next year</option>
                  <option value="compost">Compost or mulch</option>
                </select>
              </div>
              {(input.endOfLife === 'landfill' ||
                input.endOfLife === 'burned') && (
                <Num
                  id="ctf-land"
                  label="Distance to end point"
                  value={input.landfillDistanceKm}
                  unit="km"
                  onChange={(landfillDistanceKm) =>
                    set({ landfillDistanceKm })
                  }
                />
              )}
            </>
          ) : (
            <Num
              id="ctf-land-p"
              label="Distance to end point"
              value={input.landfillDistanceKm}
              unit="km"
              onChange={(landfillDistanceKm) => set({ landfillDistanceKm })}
            />
          )}
        </div>
      ) : null}

      {input.desire === 'buy' ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">
            Other Christmas tree options
          </p>
          <div>
            <label className={labelClass} htmlFor="ctf-alt">
              If you used a…
            </label>
            <select
              id="ctf-alt"
              className={selectClass}
              value={input.altType}
              onChange={(e) => set({ altType: e.target.value as AltTreeType })}
            >
              <option value="natural">Natural tree</option>
              <option value="plastic">Plastic (PVC) tree</option>
              <option value="book">Book tree</option>
              <option value="can">Can tree</option>
              <option value="floating">Floating tree</option>
              <option value="cardboard">Cardboard tree</option>
              <option value="succulent">Succulent tree</option>
            </select>
          </div>
          {showAltBought ? (
            <div>
              <label className={labelClass} htmlFor="ctf-altsize">
                Alternative tree size
              </label>
              <select
                id="ctf-altsize"
                className={selectClass}
                value={input.altTreeSize}
                onChange={(e) =>
                  set({ altTreeSize: e.target.value as TreeSizeKey })
                }
              >
                {SIZE_OPTS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
        </div>
      ) : null}

      {showDiySize ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">DIY tree size</p>
          <div>
            <label className={labelClass} htmlFor="ctf-diy">
              Tree size
            </label>
            <select
              id="ctf-diy"
              className={selectClass}
              value={input.diySize}
              onChange={(e) => set({ diySize: e.target.value as TreeSizeKey })}
            >
              {DIY_SIZE_OPTS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          {input.diySize === 'custom' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Num
                id="ctf-diy-h"
                label="Height"
                value={input.diyCustomHeightM}
                unit="m"
                onChange={(diyCustomHeightM) => set({ diyCustomHeightM })}
              />
              <Num
                id="ctf-diy-w"
                label="Width"
                value={input.diyCustomWidthM}
                unit="m"
                onChange={(diyCustomWidthM) => set({ diyCustomWidthM })}
              />
            </div>
          ) : null}
          {(input.desire === 'build' && input.buildType === 'book') ||
          (input.desire === 'buy' && input.altType === 'book') ? (
            <label className="inline-flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.hardbacksWide}
                onChange={(e) => set({ hardbacksWide: e.target.checked })}
              />
              You have at least 20 hardbacks
            </label>
          ) : null}
          <p className="text-xs text-muted-foreground">
            Use things you already own — DIY options are modeled as 0 kg CO₂e
            in this calculator.
          </p>
        </div>
      ) : null}

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Results</p>
        {errors.form ? <FieldError message={errors.form} /> : null}
        {result ? (
          <div className="space-y-2">
            {input.desire === 'buy' ? (
              <div className={readClass}>
                <span>Current tree</span>
                <span className="font-semibold">
                  {result.currentKg.toFixed(2)} kg CO₂e
                </span>
              </div>
            ) : null}
            <div className={readClass}>
              <span>
                {input.desire === 'buy' ? 'Alternative / DIY' : 'Build footprint'}
              </span>
              <span className="font-semibold">
                {result.alternativeKg.toFixed(2)} kg CO₂e
              </span>
            </div>
            {input.desire === 'buy' ? (
              <div className={readClass}>
                <span>Saved vs current</span>
                <span className="font-semibold">
                  {result.savedKg.toFixed(2)} kg CO₂e
                </span>
              </div>
            ) : null}
            {result.bookCount != null ? (
              <div className={readClass}>
                <span>Books needed</span>
                <span className="font-semibold">{result.bookCount}</span>
              </div>
            ) : null}
            <p className="text-sm text-accent">{result.differenceNote}</p>
            <p className="text-sm text-muted-foreground">
              {result.interpretation}
            </p>
            {result.equivalencies.length > 0 ? (
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li className="list-none -ml-5 font-medium text-accent">
                  Saved CO₂e is roughly equivalent to:
                </li>
                {result.equivalencies.map((e) => (
                  <li key={e.label}>
                    {e.value} {e.label}
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="text-xs text-muted-foreground">
              {result.systemBoundary}
            </p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter valid inputs to estimate CO₂e.
          </p>
        )}
      </div>
    </div>
  );
}
