import { chartRowsForTable, formatDisplay } from './calculation';

export function RingSizeChartTable() {
  const rows = chartRowsForTable();

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="min-w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          mm to ring size chart: inside diameter, circumference, UK &amp;
          Australia, US &amp; Canada, and European
        </caption>
        <thead>
          <tr className="border-b border-border bg-muted/40 text-[12px] font-semibold uppercase tracking-wide text-accent">
            <th scope="col" className="whitespace-nowrap px-3 py-2.5">
              Inside diameter (mm)
            </th>
            <th scope="col" className="whitespace-nowrap px-3 py-2.5">
              Inside circumference (mm)
            </th>
            <th scope="col" className="whitespace-nowrap px-3 py-2.5">
              UK &amp; Australia
            </th>
            <th scope="col" className="whitespace-nowrap px-3 py-2.5">
              US &amp; Canada
            </th>
            <th scope="col" className="whitespace-nowrap px-3 py-2.5">
              European
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={`${row.usCanada}-${row.ukAustralia}-${i}`}
              className={
                i % 2 === 0
                  ? 'border-b border-border/70 bg-white'
                  : 'border-b border-border/70 bg-muted/20'
              }
            >
              <td className="whitespace-nowrap px-3 py-2 tabular-nums text-accent">
                {formatDisplay(row.diameterMm, 2)}
              </td>
              <td className="whitespace-nowrap px-3 py-2 tabular-nums text-accent">
                {formatDisplay(row.circumferenceMm, 2)}
              </td>
              <td className="whitespace-nowrap px-3 py-2 text-accent">
                {row.ukAustralia}
              </td>
              <td className="whitespace-nowrap px-3 py-2 text-accent">
                {row.usCanada}
              </td>
              <td className="whitespace-nowrap px-3 py-2 text-accent">
                {row.european}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
