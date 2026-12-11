/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'New York City WGS84 to UTM',
  inputs: {
    latitude: 40.7128,
    longitude: -74.006,
  },
  outputs: {
    zone: 18,
    hemisphere: 'N',
    easting: 583959.372324085,
    northing: 4507350.998243321,
    epsg: 'EPSG:32618',
    centralMeridian: -75,
  },
  prose:
    'Latitude 40.7128° and longitude −74.006° project to UTM zone 18N (EPSG:32618) at easting 583959.372324085 m and northing 4507350.998243321 m.',
} as const;
