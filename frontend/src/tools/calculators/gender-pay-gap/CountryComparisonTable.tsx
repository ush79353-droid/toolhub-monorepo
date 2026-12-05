'use client';

import * as React from 'react';
import {
  COUNTRY_PAY_GAP_DATA,
  GPG_SOURCE_URL,
  type CountryPayGapRow,
} from './country-data';

type SortKey = 'name' | 'gap' | 'year';

function sortRows(
  rows: readonly CountryPayGapRow[],
  key: SortKey,
  dir: 1 | -1
): CountryPayGapRow[] {
  return [...rows].sort((a, b) => {
    if (key === 'name') return a.name.localeCompare(b.name) * dir;
    if (key === 'year') {
      const ay = a.year ?? -Infinity;
      const by = b.year ?? -Infinity;
      return (ay - by) * dir;
    }
    const ag = a.gapPercent;
    const bg = b.gapPercent;
    if (ag == null && bg == null) return a.name.localeCompare(b.name);
    if (ag == null) return 1;
    if (bg == null) return -1;
    return (ag - bg) * dir;
  });
}

export function CountryComparisonTable() {
  const [sortKey, setSortKey] = React.useState<SortKey>('name');
  const [dir, setDir] = React.useState<1 | -1>(1);

  const toggle = (key: SortKey) => {
    if (sortKey === key) {
      setDir((d) => (d === 1 ? -1 : 1));
    } else {
      setSortKey(key);
      setDir(key === 'gap' ? -1 : 1);
    }
  };

  const rows = sortRows(COUNTRY_PAY_GAP_DATA, sortKey, dir);

  const headerBtn = (key: SortKey, label: string) => (
    <button
      type="button"
      className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
      onClick={() => toggle(key)}
    >
      {label}
      {sortKey === key ? (dir === 1 ? ' ↑' : ' ↓') : ''}
    </button>
  );

  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-border">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-muted/40 text-accent">
          <tr>
            <th className="px-3 py-2">{headerBtn('name', 'Country')}</th>
            <th className="px-3 py-2">{headerBtn('gap', 'Wage gap')}</th>
            <th className="px-3 py-2">{headerBtn('year', 'Year')}</th>
            <th className="px-3 py-2">Source</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-border">
              <td className="px-3 py-2 text-accent">{row.name}</td>
              <td className="px-3 py-2 tabular-nums text-muted-foreground">
                {row.gapPercent == null ? '—' : `${row.gapPercent}%`}
              </td>
              <td className="px-3 py-2 tabular-nums text-muted-foreground">
                {row.year ?? '—'}
              </td>
              <td className="px-3 py-2 text-muted-foreground">
                <a
                  href={row.sourceUrl || GPG_SOURCE_URL}
                  className="text-primary hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {row.source}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
