'use client';

import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { formatScaledAmount, magnitudeLabel } from './calculation';
import {
  GDP_CURRENCY_CODES,
  GDP_MAGNITUDE_OPTIONS,
  type GdpFieldErrors,
  type GdpInput,
  type GdpMagnitude,
  type GdpResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-xs text-accent outline-none focus:ring-2 focus:ring-ring';
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const btnGreen = 'bg-emerald-600 text-white hover:bg-emerald-700';

function FieldShell({
  error,
  muted,
  children,
}: {
  error?: string;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border focus-within:ring-2 focus-within:ring-ring ${
        muted ? 'border-border bg-muted/40' : 'border-border bg-white'
      } ${error ? 'border-rose-400' : ''}`}
    >
      {children}
    </div>
  );
}

function MoneyRow({
  id,
  label,
  tip,
  value,
  magnitude,
  symbol,
  readOnly,
  error,
  onValue,
  onMagnitude,
  displayValue,
}: {
  id: string;
  label: string;
  tip: string;
  value: string;
  magnitude: GdpMagnitude;
  symbol: string;
  readOnly?: boolean;
  error?: string;
  onValue?: (v: string) => void;
  onMagnitude?: (m: GdpMagnitude) => void;
  displayValue?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        <InfoTooltip label={label} text={tip} />
      </label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <FieldShell error={error} muted={readOnly}>
          <span className="pl-3 text-sm text-muted-foreground" aria-hidden>
            {symbol}
          </span>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            readOnly={readOnly}
            tabIndex={readOnly ? -1 : 0}
            className={`${inputClass} ${readOnly ? 'cursor-default font-semibold' : ''}`}
            value={readOnly ? (displayValue ?? '') : value}
            onChange={
              readOnly || !onValue
                ? undefined
                : (e) => onValue(e.target.value)
            }
            placeholder={readOnly ? undefined : '0'}
          />
        </FieldShell>
        <select
          className={selectClass}
          aria-label={`${label} magnitude`}
          value={magnitude}
          disabled={readOnly}
          onChange={
            readOnly || !onMagnitude
              ? undefined
              : (e) => onMagnitude(e.target.value as GdpMagnitude)
          }
        >
          {GDP_MAGNITUDE_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      {error ? (
        <p className="mt-1 text-xs text-rose-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface Props {
  input: GdpInput;
  errors: GdpFieldErrors;
  result: GdpResult | null;
  onChange: (next: GdpInput) => void;
  onCalculate: () => void;
  onClear: () => void;
  onLoadExample: () => void;
}

export function GdpForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
  onLoadExample,
}: Props) {
  const set = (patch: Partial<GdpInput>) => onChange({ ...input, ...patch });
  const symbol = getCurrencySymbol(input.currency);
  const mag = result?.displayMagnitude ?? 'millions';

  const nxDisplay = result
    ? formatScaledAmount(result.nxDisplay, mag, '').trim()
    : '';
  const gdpDisplay = result
    ? formatScaledAmount(result.gdpDisplay, mag, '').trim()
    : '';

  return (
    <div className={panelClass}>
      <p className="rounded-lg border border-sky-200/80 bg-sky-50/90 px-3.5 py-2.5 text-xs leading-relaxed text-sky-950/90">
        Enter expenditure components. Currency is denomination only (no FX
        conversion). Magnitudes scale each field before summing.
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-accent">Currency</span>
        <CurrencySelect
          id="gdp-currency"
          value={input.currency}
          onChange={(currency) => set({ currency })}
          allowedCodes={GDP_CURRENCY_CODES}
          aria-label="GDP currency denomination"
        />
      </div>

      <button
        type="button"
        onClick={onLoadExample}
        className="text-xs font-medium text-primary underline-offset-2 hover:underline"
      >
        Load worked example (870 million PKR)
      </button>

      <MoneyRow
        id="gdp-c"
        label="Consumption"
        tip="Household spending on goods and services (food, housing, transport, healthcare, education, etc.)."
        value={input.consumption}
        magnitude={input.consumptionMag}
        symbol={symbol}
        error={errors.consumption}
        onValue={(consumption) => set({ consumption })}
        onMagnitude={(consumptionMag) => set({ consumptionMag })}
      />
      <MoneyRow
        id="gdp-i"
        label="Investment"
        tip="Spending on newly produced capital goods: machinery, buildings, infrastructure, residential construction, inventory investment."
        value={input.investment}
        magnitude={input.investmentMag}
        symbol={symbol}
        error={errors.investment}
        onValue={(investment) => set({ investment })}
        onMagnitude={(investmentMag) => set({ investmentMag })}
      />
      <MoneyRow
        id="gdp-g"
        label="Government purchases"
        tip="Government spending on goods and services. Transfer payments are not purchases of goods and services."
        value={input.government}
        magnitude={input.governmentMag}
        symbol={symbol}
        error={errors.government}
        onValue={(government) => set({ government })}
        onMagnitude={(governmentMag) => set({ governmentMag })}
      />
      <MoneyRow
        id="gdp-x"
        label="Exports"
        tip="Domestically produced goods and services sold abroad."
        value={input.exports}
        magnitude={input.exportsMag}
        symbol={symbol}
        error={errors.exports}
        onValue={(exports) => set({ exports })}
        onMagnitude={(exportsMag) => set({ exportsMag })}
      />
      <MoneyRow
        id="gdp-m"
        label="Imports"
        tip="Foreign-produced goods and services purchased domestically."
        value={input.imports}
        magnitude={input.importsMag}
        symbol={symbol}
        error={errors.imports}
        onValue={(imports) => set({ imports })}
        onMagnitude={(importsMag) => set({ importsMag })}
      />

      <MoneyRow
        id="gdp-nx"
        label="Net exports"
        tip="Net exports = Exports − Imports. May be positive (surplus) or negative (deficit)."
        value=""
        magnitude={mag}
        symbol={symbol}
        readOnly
        displayValue={nxDisplay}
      />
      <MoneyRow
        id="gdp-gdp"
        label="Gross domestic product"
        tip="GDP = C + I + G + (X − M)."
        value=""
        magnitude={mag}
        symbol={symbol}
        readOnly
        displayValue={gdpDisplay}
      />

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button type="button" className={btnGreen} onClick={onCalculate}>
          Calculate
        </Button>
        <Button type="button" variant="outline" onClick={onClear}>
          Clear
        </Button>
      </div>

      {result ? (
        <div
          className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4"
          aria-live="polite"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Gross Domestic Product (GDP)
          </p>
          <p className="mt-1 text-2xl font-semibold text-accent">
            {result.formattedGdp}
          </p>
          <dl className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Consumption</dt>
              <dd className="font-medium text-accent">
                {formatScaledAmount(
                  result.cDisplay,
                  result.displayMagnitude,
                  result.currency,
                )}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Investment</dt>
              <dd className="font-medium text-accent">
                {formatScaledAmount(
                  result.iDisplay,
                  result.displayMagnitude,
                  result.currency,
                )}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Government purchases</dt>
              <dd className="font-medium text-accent">
                {formatScaledAmount(
                  result.gDisplay,
                  result.displayMagnitude,
                  result.currency,
                )}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Exports</dt>
              <dd className="font-medium text-accent">
                {formatScaledAmount(
                  result.xDisplay,
                  result.displayMagnitude,
                  result.currency,
                )}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Imports</dt>
              <dd className="font-medium text-accent">
                {formatScaledAmount(
                  result.mDisplay,
                  result.displayMagnitude,
                  result.currency,
                )}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Net exports</dt>
              <dd className="font-medium text-accent">{result.formattedNx}</dd>
            </div>
          </dl>
          <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-white/70 px-3 py-2 text-xs text-accent">
            {result.formulaBreakdown}
          </pre>
          <p className="mt-2 text-xs text-muted-foreground">
            {result.tradeInterpretation}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Display scale: {magnitudeLabel(result.displayMagnitude)}{' '}
            {result.currency} (denomination only)
          </p>
        </div>
      ) : null}
    </div>
  );
}
