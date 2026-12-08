'use client';

import type { MileageResult } from './types';

/** Project lon/lat to SVG using equirectangular fit of route bounds. */
function project(
  lon: number,
  lat: number,
  bounds: { minLon: number; maxLon: number; minLat: number; maxLat: number },
  width: number,
  height: number,
  pad: number,
): { x: number; y: number } {
  const lonSpan = Math.max(bounds.maxLon - bounds.minLon, 1e-6);
  const latSpan = Math.max(bounds.maxLat - bounds.minLat, 1e-6);
  const usableW = width - pad * 2;
  const usableH = height - pad * 2;
  const x = pad + ((lon - bounds.minLon) / lonSpan) * usableW;
  const y = pad + ((bounds.maxLat - lat) / latSpan) * usableH;
  return { x, y };
}

export function MileageMap({ result }: { result: MileageResult }) {
  const route = result.routes[result.selectedIndex];
  const coords = route?.geometry?.coordinates ?? [];

  const points: [number, number][] =
    coords.length >= 2
      ? coords
      : [
          [result.from.lon, result.from.lat],
          [result.to.lon, result.to.lat],
        ];

  const lons = points.map((p) => p[0]);
  const lats = points.map((p) => p[1]);
  const bounds = {
    minLon: Math.min(...lons, result.from.lon, result.to.lon),
    maxLon: Math.max(...lons, result.from.lon, result.to.lon),
    minLat: Math.min(...lats, result.from.lat, result.to.lat),
    maxLat: Math.max(...lats, result.from.lat, result.to.lat),
  };

  const width = 640;
  const height = 320;
  const pad = 24;
  const path = points
    .map((p, i) => {
      const { x, y } = project(p[0], p[1], bounds, width, height, pad);
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
  const fromPt = project(
    result.from.lon,
    result.from.lat,
    bounds,
    width,
    height,
    pad,
  );
  const toPt = project(result.to.lon, result.to.lat, bounds, width, height, pad);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-sky-50/40">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Driving route from ${result.fromLabel} to ${result.toLabel}`}
      >
        <rect width={width} height={height} fill="#f0f9ff" />
        <path
          d={path}
          fill="none"
          stroke="#0369a1"
          strokeWidth={3}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx={fromPt.x} cy={fromPt.y} r={7} fill="#16a34a" />
        <circle cx={toPt.x} cy={toPt.y} r={7} fill="#dc2626" />
        <text
          x={fromPt.x + 10}
          y={fromPt.y - 8}
          className="fill-accent text-[11px]"
        >
          From
        </text>
        <text x={toPt.x + 10} y={toPt.y - 8} className="fill-accent text-[11px]">
          To
        </text>
      </svg>
      <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
        Schematic route geometry from OSRM (not a tile map). Green = start, red
        = destination.
      </p>
    </div>
  );
}
