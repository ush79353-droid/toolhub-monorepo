'use client';

import * as React from 'react';
import { COMMON_COMPOUNDS } from './commonCompounds';
import { formatMolecularWeight } from './calculation';
import { PERIODIC_ELEMENTS } from './periodicTableData';
import {
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  type MolecularWeightFieldErrors,
  type MolecularWeightInput,
  type MolecularWeightResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const bannerClass =
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-accent';
const btnPrimary =
  'inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:opacity-95';
const btnSecondary =
  'inline-flex h-11 items-center justify-center rounded-lg border border-border bg-white px-4 text-sm font-medium text-accent hover:bg-muted/40';

interface Props {
  input: MolecularWeightInput;
  errors: MolecularWeightFieldErrors;
  result: MolecularWeightResult | null;
  onChange: (next: MolecularWeightInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

export function MolecularWeightForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<MolecularWeightInput>) =>
    onChange({ ...input, ...patch });

  const [compoundQuery, setCompoundQuery] = React.useState('');
  const [tableQuery, setTableQuery] = React.useState('');

  const compounds = React.useMemo(() => {
    const q = compoundQuery.trim().toLowerCase();
    if (!q) return COMMON_COMPOUNDS;
    return COMMON_COMPOUNDS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.formula.toLowerCase().includes(q),
    );
  }, [compoundQuery]);

  const tableRows = React.useMemo(() => {
    const q = tableQuery.trim().toLowerCase();
    if (!q) return PERIODIC_ELEMENTS;
    return PERIODIC_ELEMENTS.filter(
      (e) =>
        String(e.atomicNumber) === q ||
        e.symbol.toLowerCase() === q ||
        e.name.toLowerCase().includes(q) ||
        e.symbol.toLowerCase().includes(q),
    );
  }, [tableQuery]);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      <div className={bannerClass} role="note">
        Modify the values and click the Calculate button to use.
      </div>

      <div className={sectionClass}>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="mw-formula">
              Molecular Formula
            </label>
            <div className={shellClass}>
              <input
                id="mw-formula"
                className={inputClass}
                value={input.formula}
                onChange={(e) =>
                  set({ formula: e.target.value, selectedCompound: '' })
                }
                placeholder="Enter a chemical formula (e.g., H2O, NaCl, C6H12O6)"
                autoComplete="off"
                spellCheck={false}
              />
            </div>
            {errors.formula ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.formula}
              </p>
            ) : null}
          </div>

          <div>
            <label className={labelClass} htmlFor="mw-common">
              Common Chemicals
            </label>
            <input
              className="mb-2 h-9 w-full rounded-lg border border-border px-3 text-xs"
              placeholder="Search compounds…"
              value={compoundQuery}
              onChange={(e) => setCompoundQuery(e.target.value)}
              aria-label="Search common chemicals"
            />
            <select
              id="mw-common"
              className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
              value={input.selectedCompound}
              onChange={(e) => {
                const formula = e.target.value;
                set({ formula, selectedCompound: formula });
              }}
            >
              <option value="">-- Select --</option>
              {compounds.map((c) => (
                <option key={c.formula + c.name} value={c.formula}>
                  {c.name} ({c.formula})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnPrimary} onClick={onCalculate}>
          Calculate
        </button>
        <button type="button" className={btnSecondary} onClick={onClear}>
          Clear
        </button>
      </div>

      {result ? (
        <div className="space-y-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-900/70">
              Molecular Weight
            </p>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {formatMolecularWeight(result.molecularWeight)} g/mol
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Molar mass {formatMolecularWeight(result.molarMass)} g/mol ·
              molecular mass ≈ {formatMolecularWeight(result.molecularMassU)} u
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-white px-3 py-3 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-xs text-muted-foreground">Formula</dt>
              <dd className="font-semibold">{result.originalFormula}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Normalized</dt>
              <dd className="font-semibold">{result.normalizedFormula}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Atoms</dt>
              <dd className="font-semibold tabular-nums">{result.totalAtoms}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Elements</dt>
              <dd className="font-semibold tabular-nums">
                {result.uniqueElements}
              </dd>
            </div>
          </dl>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead className="bg-sky-700 text-xs uppercase text-white">
                <tr>
                  <th className="px-3 py-2 font-medium">Element</th>
                  <th className="px-3 py-2 font-medium">Symbol</th>
                  <th className="px-3 py-2 font-medium text-right">Count</th>
                  <th className="px-3 py-2 font-medium text-right">
                    Atomic Wt
                  </th>
                  <th className="px-3 py-2 font-medium text-right">
                    Contribution
                  </th>
                </tr>
              </thead>
              <tbody>
                {result.elementCounts.map((row, i) => (
                  <tr
                    key={row.symbol}
                    className={i % 2 === 0 ? 'bg-white' : 'bg-muted/20'}
                  >
                    <td className="px-3 py-2 text-accent">
                      {row.name}
                      {row.usesRepresentativeMass ? ' *' : ''}
                    </td>
                    <td className="px-3 py-2">{row.symbol}</td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {row.count}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {row.atomicWeight}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {formatMolecularWeight(row.contribution)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-muted/40 font-semibold">
                  <td className="px-3 py-2" colSpan={2}>
                    Total
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums">
                    {result.totalAtoms}
                  </td>
                  <td className="px-3 py-2" />
                  <td className="px-3 py-2 text-right tabular-nums">
                    {formatMolecularWeight(result.molecularWeight)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {result.elementCounts.some((r) => r.usesRepresentativeMass) ? (
            <p className="text-[11px] text-muted-foreground">
              * Uses representative mass number (no standard atomic weight).
            </p>
          ) : null}

          <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-border bg-white px-3 py-3 font-mono text-[11px] text-accent">
            {result.formulaText}
          </pre>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">{EMPTY_RESULT_MESSAGE}</p>
      )}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Periodic table search (in-calculator)
        </h3>
        <input
          className="mt-2 h-9 w-full rounded-lg border border-border px-3 text-xs"
          placeholder="Search by number, symbol, or name…"
          value={tableQuery}
          onChange={(e) => setTableQuery(e.target.value)}
          aria-label="Search periodic table"
        />
        <div className="mt-2 max-h-48 overflow-auto rounded-lg border border-border">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-sky-700 text-white">
              <tr>
                <th className="px-2 py-1">Z</th>
                <th className="px-2 py-1">Sym</th>
                <th className="px-2 py-1">Name</th>
                <th className="px-2 py-1 text-right">Wt</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.slice(0, 40).map((e, i) => (
                <tr
                  key={e.atomicNumber}
                  className={i % 2 === 0 ? 'bg-white' : 'bg-muted/20'}
                >
                  <td className="px-2 py-1 tabular-nums">{e.atomicNumber}</td>
                  <td className="px-2 py-1">{e.symbol}</td>
                  <td className="px-2 py-1">{e.name}</td>
                  <td className="px-2 py-1 text-right tabular-nums">
                    {e.atomicWeight ?? e.representativeMass ?? 'NA'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
