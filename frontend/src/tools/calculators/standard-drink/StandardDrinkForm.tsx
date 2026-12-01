'use client';

import * as React from 'react';
import type {
  StandardDrinkFieldErrors,
  StandardDrinkInput,
  StandardDrinkResult,
  VolumeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: StandardDrinkInput;
  errors: StandardDrinkFieldErrors;
  result: StandardDrinkResult | null;
  onChange: (input: StandardDrinkInput) => void;
}

function CountRow({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={0}
        step={1}
        className={inputClass}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function StandardDrinkForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<StandardDrinkInput>) =>
    onChange({ ...input, ...patch });
  const [cocktailsOpen, setCocktailsOpen] = React.useState(false);
  const [customOpen, setCustomOpen] = React.useState(false);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="Region">
        <fieldset>
          <legend className={labelClass}>Which country are you based in?</legend>
          <div className="flex flex-col gap-2 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="sd-region"
                checked={input.region === 'us_canada'}
                onChange={() => set({ region: 'us_canada' })}
              />
              The USA or Canada
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="sd-region"
                checked={input.region === 'au_nz'}
                onChange={() => set({ region: 'au_nz' })}
              />
              Australia or New Zealand
            </label>
          </div>
          {result?.regionNote ? (
            <p className="mt-2 text-xs text-muted-foreground">
              {result.regionNote}
            </p>
          ) : null}
        </fieldset>
      </section>

      <section className={sectionClass} aria-label="Common beverages">
        <h3 className="text-sm font-semibold text-accent">
          Common alcoholic beverages
        </h3>
        <CountRow
          id="sd-reg"
          label="Regular beer (12 fl oz)"
          value={input.regularBeerCount}
          onChange={(v) => set({ regularBeerCount: v })}
        />
        <CountRow
          id="sd-pint"
          label="Pint of beer (16 fl oz)"
          value={input.pintBeerCount}
          onChange={(v) => set({ pintBeerCount: v })}
        />
        <CountRow
          id="sd-bomber"
          label="Bomber of beer (22 fl oz)"
          value={input.bomberBeerCount}
          onChange={(v) => set({ bomberBeerCount: v })}
        />
        <CountRow
          id="sd-wine"
          label="Glass of wine (5 fl oz)"
          value={input.wineCount}
          onChange={(v) => set({ wineCount: v })}
        />
        <CountRow
          id="sd-malt"
          label="Malt liquor (8–9 fl oz)"
          value={input.maltLiquorCount}
          onChange={(v) => set({ maltLiquorCount: v })}
        />
        <CountRow
          id="sd-spirit"
          label="Jigger of spirit (1.5 fl oz)"
          value={input.spiritCount}
          onChange={(v) => set({ spiritCount: v })}
        />
      </section>

      <section className={sectionClass} aria-label="Cocktails">
        <button
          type="button"
          className="text-sm font-semibold text-primary"
          onClick={() => setCocktailsOpen((o) => !o)}
          aria-expanded={cocktailsOpen}
        >
          Cocktails {cocktailsOpen ? '▾' : '▸'}
        </button>
        {cocktailsOpen ? (
          <div className="mt-3 space-y-3">
            <CountRow
              id="sd-marg"
              label="Margarita"
              value={input.margaritaCount}
              onChange={(v) => set({ margaritaCount: v })}
            />
            <CountRow
              id="sd-mart"
              label="Martini"
              value={input.martiniCount}
              onChange={(v) => set({ martiniCount: v })}
            />
            <CountRow
              id="sd-moj"
              label="Mojito"
              value={input.mojitoCount}
              onChange={(v) => set({ mojitoCount: v })}
            />
            <CountRow
              id="sd-rum"
              label="Rum & coke"
              value={input.rumCokeCount}
              onChange={(v) => set({ rumCokeCount: v })}
            />
            <CountRow
              id="sd-vod"
              label="Vodka & tonic"
              value={input.vodkaTonicCount}
              onChange={(v) => set({ vodkaTonicCount: v })}
            />
          </div>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Custom drink">
        <button
          type="button"
          className="text-sm font-semibold text-primary"
          onClick={() => setCustomOpen((o) => !o)}
          aria-expanded={customOpen}
        >
          Enter a custom drink {customOpen ? '▾' : '▸'}
        </button>
        {customOpen ? (
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="sd-cvol">
                Drink volume
              </label>
              <div className="flex gap-2">
                <input
                  id="sd-cvol"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.customVolumeRaw}
                  onChange={(e) => set({ customVolumeRaw: e.target.value })}
                />
                <select
                  className={selectClass}
                  value={input.customVolumeUnit}
                  onChange={(e) =>
                    set({ customVolumeUnit: e.target.value as VolumeUnit })
                  }
                  aria-label="Volume unit"
                >
                  <option value="mL">mL</option>
                  <option value="fl_oz">fl oz</option>
                </select>
              </div>
              {errors.customVolumeRaw ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.customVolumeRaw}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="sd-cabv">
                Alcohol by volume
              </label>
              <div className="relative">
                <input
                  id="sd-cabv"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step="any"
                  className={inputClass}
                  value={input.customAbvRaw}
                  onChange={(e) => set({ customAbvRaw: e.target.value })}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  %
                </span>
              </div>
              {errors.customAbvRaw ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.customAbvRaw}
                </p>
              ) : null}
            </div>
            <div>
              <p className={labelClass}>Custom standard drinks</p>
              <div className={resultBox}>
                {result ? result.customStandardDrinks : '—'}
              </div>
            </div>
          </div>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Result">
        <p className={labelClass}>Your result — Standard drinks</p>
        <div className={resultBox}>
          {result ? result.standardDrinks : '—'}
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">
            Total ethanol ≈ {result.totalEthanolGrams} g · 1 drink ={' '}
            {result.gramsPerStandardDrink} g
          </p>
        ) : null}
      </section>

      {errors.form ? (
        <p className="text-xs text-destructive">{errors.form}</p>
      ) : null}
    </form>
  );
}
