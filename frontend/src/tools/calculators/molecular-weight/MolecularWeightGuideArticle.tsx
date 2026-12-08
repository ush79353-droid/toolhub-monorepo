'use client';

import * as React from 'react';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateMolecularWeight, formatMolecularWeight } from './calculation';
import { MW_FAQS } from './content';
import { PERIODIC_ELEMENTS } from './periodicTableData';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-6 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const formula =
  'mt-3 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-accent sm:text-sm';
const card =
  'mt-3 rounded-xl border border-border bg-muted/15 px-4 py-3 text-sm text-accent';

const examples = ['H2O', 'NH3', 'CuSO4·5H2O'] as const;

export function MolecularWeightGuideArticle() {
  const [query, setQuery] = React.useState('');
  const rows = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PERIODIC_ELEMENTS;
    return PERIODIC_ELEMENTS.filter(
      (e) =>
        String(e.atomicNumber) === q ||
        e.symbol.toLowerCase() === q ||
        e.name.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <article className="prose-omni max-w-none">
      <h2 id="mw-terms" className={h2}>
        Atomic Weight, Molecular Weight, and Molar Mass
      </h2>

      <h3 className={h3}>Term Definitions</h3>
      <p className={p}>
        Atomic number is the proton count. A chemical formula lists element
        symbols and atom counts. Atomic weight is the conventional relative
        atomic mass used in calculations. Molecular weight (relative molecular
        mass) sums those contributions for a molecule.
      </p>

      <h3 className={h3}>Atomic Weight</h3>
      <p className={p}>
        Standard atomic weights reflect isotopic abundance where defined. Some
        elements are listed as intervals in literature; this tool uses abridged
        conventional values for calculation.
      </p>

      <h3 className={h3}>Molecular Weight</h3>
      <div className={formula}>Mr = Σ(nᵢ × Arᵢ)</div>
      <p className={p}>
        Relative molecular mass is dimensionless; its numerical value equals
        molar mass in g/mol for the same formula.
      </p>

      <h3 className={h3}>Molar Mass</h3>
      <p className={p}>
        Molar mass is the mass of one mole of substance (g/mol). For water, Mr ≈
        18.015 and molar mass ≈ 18.015 g/mol.
      </p>

      <h3 className={h3}>Molecular Mass</h3>
      <p className={p}>
        Molecular mass is the mass of one molecule, typically in unified atomic
        mass units (u or Da). It is numerically equal to Mr for the same
        composition but is not the same physical quantity as molar mass.
      </p>

      <h2 id="mw-how" className={h2}>
        Calculating Molecular Weight and Molar Mass
      </h2>
      <p className={p}>
        Identify the formula, list elements and subscripts (default count = 1),
        look up atomic weights, multiply, and sum: MW = Σ(count × atomic
        weight).
      </p>

      <h2 id="mw-examples" className={h2}>
        Worked Chemical Formula Examples
      </h2>
      {examples.map((f) => {
        const r = calculateMolecularWeight(f);
        return (
          <div key={f} className={card}>
            <p className="font-semibold">{f}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
              {r.elementCounts.map((row) => (
                <li key={row.symbol}>
                  {row.name} ({row.symbol}): {row.count} × {row.atomicWeight} ={' '}
                  {formatMolecularWeight(row.contribution)}
                </li>
              ))}
            </ul>
            <p className="mt-2 font-medium">
              Total = {formatMolecularWeight(r.molecularWeight)} g/mol
            </p>
          </div>
        );
      })}

      <h2 id="mw-table" className={h2}>
        Table of Abridged Standard Atomic Weights
      </h2>
      <p className={p}>
        All 118 elements. NA means no standard atomic weight; a representative
        mass number is shown instead. Densities are approximate.
      </p>
      <input
        className="mt-3 h-10 w-full max-w-md rounded-lg border border-border px-3 text-sm"
        placeholder="Search Z, symbol, or name…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search atomic weight table"
      />
      <div className="mt-3 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-sky-700 text-xs uppercase text-white">
            <tr>
              <th className="px-3 py-2">Atomic Number</th>
              <th className="px-3 py-2">Symbol</th>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2 text-right">Atomic Weight (g/mol)</th>
              <th className="px-3 py-2 text-right">Density (g/cm³)</th>
              <th className="px-3 py-2">Phase</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((e, i) => (
              <tr
                key={e.atomicNumber}
                className={i % 2 === 0 ? 'bg-white' : 'bg-muted/20'}
              >
                <td className="px-3 py-1.5 tabular-nums text-accent">
                  {e.atomicNumber}
                </td>
                <td className="px-3 py-1.5 font-medium">{e.symbol}</td>
                <td className="px-3 py-1.5">{e.name}</td>
                <td className="px-3 py-1.5 text-right tabular-nums">
                  {e.atomicWeight ??
                    (e.representativeMass != null
                      ? `~${e.representativeMass}*`
                      : 'NA')}
                </td>
                <td className="px-3 py-1.5 text-right tabular-nums">
                  {e.density ?? 'NA'}
                </td>
                <td className="px-3 py-1.5 capitalize text-muted-foreground">
                  {e.phase}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        * Representative mass number (not a standard atomic weight).
      </p>

      <h2 id="mw-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...MW_FAQS]} />
      </div>
    </article>
  );
}
