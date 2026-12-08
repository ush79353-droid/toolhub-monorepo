import {
  buildHeatIndexChart,
  chartCellClass,
  CHART_TEMPS_F,
} from './calculation';

export function HeatIndexChart() {
  const rows = buildHeatIndexChart();

  return (
    <div className="mt-3 space-y-3">
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-max min-w-full border-collapse text-center text-[11px] sm:text-xs">
          <caption className="sr-only">
            Heat index (°F) by air temperature and relative humidity
          </caption>
          <thead>
            <tr className="bg-muted/40 text-muted-foreground">
              <th className="sticky left-0 z-10 bg-muted/40 px-2 py-2 text-left font-medium">
                RH % \\ T °F
              </th>
              {CHART_TEMPS_F.map((t) => (
                <th key={t} className="px-1.5 py-2 font-medium tabular-nums">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.rh} className="border-t border-border">
                <th className="sticky left-0 z-10 bg-white px-2 py-1.5 text-left font-medium text-accent">
                  {row.rh}
                </th>
                {row.cells.map((cell) => (
                  <td
                    key={`${row.rh}-${cell.tempF}`}
                    className={`px-1.5 py-1.5 tabular-nums ${chartCellClass(cell.hiF)}`}
                  >
                    {cell.hiF == null ? '—' : cell.hiF}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="flex flex-wrap gap-2 text-xs text-muted-foreground">
        <Legend swatch="bg-amber-100 border-amber-300" label="Caution" />
        <Legend swatch="bg-orange-200 border-orange-400" label="Extreme Caution" />
        <Legend swatch="bg-orange-400 border-orange-600" label="Danger" />
        <Legend swatch="bg-red-600 border-red-700" label="Extreme Danger" />
      </ul>
      <p className="text-xs text-muted-foreground">
        Values computed with the same NOAA methodology as the calculator (°F).
        Scroll horizontally on small screens.
      </p>
    </div>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <li className="inline-flex items-center gap-1.5">
      <span
        className={`inline-block h-3 w-3 rounded-sm border ${swatch}`}
        aria-hidden
      />
      {label}
    </li>
  );
}
