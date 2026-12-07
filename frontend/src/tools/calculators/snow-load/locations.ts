/**
 * NBC 2020 Table C-2 Ss/Sr (kPa) curated for the calculator.
 * Primary source mirror: NBC 2020 Appendix C via publicly tabulated city values
 * (2x4math.com/canada/snow-load, citing NBC 2020 Table C-2).
 * 100 Mile House: BC Building Code Appendix C Table C-2 (Ss 2.6, Sr 0.3).
 */

export interface SnowLocation {
  name: string;
  ssKpa: number;
  srKpa: number;
}

export interface SnowProvince {
  name: string;
  locations: readonly SnowLocation[];
}

export const SNOW_PROVINCES: readonly SnowProvince[] = [
  {
    name: 'British Columbia',
    locations: [
      { name: '100 Mile House', ssKpa: 2.6, srKpa: 0.3 },
      { name: 'Vancouver', ssKpa: 1.8, srKpa: 0.2 },
      { name: 'Burnaby', ssKpa: 2.9, srKpa: 0.7 },
      { name: 'Surrey', ssKpa: 2.4, srKpa: 0.3 },
      { name: 'Richmond', ssKpa: 1.5, srKpa: 0.2 },
      { name: 'North Vancouver', ssKpa: 3.0, srKpa: 0.3 },
      { name: 'Abbotsford', ssKpa: 2.0, srKpa: 0.3 },
      { name: 'Victoria', ssKpa: 1.1, srKpa: 0.2 },
      { name: 'Nanaimo', ssKpa: 2.1, srKpa: 0.4 },
      { name: 'Kelowna', ssKpa: 1.7, srKpa: 0.1 },
      { name: 'Kamloops', ssKpa: 1.8, srKpa: 0.2 },
      { name: 'Prince George', ssKpa: 3.4, srKpa: 0.2 },
      { name: 'Cranbrook', ssKpa: 3.0, srKpa: 0.2 },
      { name: 'Nelson', ssKpa: 4.2, srKpa: 0.1 },
    ],
  },
  {
    name: 'Alberta',
    locations: [
      { name: 'Calgary', ssKpa: 1.1, srKpa: 0.1 },
      { name: 'Edmonton', ssKpa: 1.7, srKpa: 0.1 },
      { name: 'Red Deer', ssKpa: 1.8, srKpa: 0.1 },
      { name: 'Lethbridge', ssKpa: 1.2, srKpa: 0.1 },
      { name: 'Grande Prairie', ssKpa: 2.2, srKpa: 0.1 },
      { name: 'Banff', ssKpa: 3.3, srKpa: 0.1 },
    ],
  },
  {
    name: 'Saskatchewan',
    locations: [
      { name: 'Saskatoon', ssKpa: 1.7, srKpa: 0.1 },
      { name: 'Regina', ssKpa: 1.4, srKpa: 0.1 },
      { name: 'Prince Albert', ssKpa: 1.9, srKpa: 0.1 },
    ],
  },
  {
    name: 'Manitoba',
    locations: [
      { name: 'Winnipeg', ssKpa: 1.9, srKpa: 0.2 },
      { name: 'Brandon', ssKpa: 2.1, srKpa: 0.2 },
      { name: 'Thompson', ssKpa: 2.4, srKpa: 0.2 },
    ],
  },
  {
    name: 'Ontario',
    locations: [
      { name: 'Toronto', ssKpa: 0.9, srKpa: 0.4 },
      { name: 'Ottawa', ssKpa: 2.4, srKpa: 0.4 },
      { name: 'Hamilton', ssKpa: 1.1, srKpa: 0.4 },
      { name: 'London', ssKpa: 1.9, srKpa: 0.4 },
      { name: 'Thunder Bay', ssKpa: 2.9, srKpa: 0.4 },
      { name: 'Sudbury', ssKpa: 2.5, srKpa: 0.4 },
    ],
  },
  {
    name: 'Quebec',
    locations: [
      { name: 'Montreal', ssKpa: 2.6, srKpa: 0.4 },
      { name: 'Quebec City', ssKpa: 3.6, srKpa: 0.6 },
      { name: 'Gatineau', ssKpa: 2.5, srKpa: 0.4 },
      { name: 'Sherbrooke', ssKpa: 2.2, srKpa: 0.6 },
    ],
  },
  {
    name: 'New Brunswick',
    locations: [
      { name: 'Moncton', ssKpa: 3.0, srKpa: 0.6 },
      { name: 'Fredericton', ssKpa: 3.1, srKpa: 0.6 },
      { name: 'Saint John', ssKpa: 2.3, srKpa: 0.6 },
    ],
  },
  {
    name: 'Nova Scotia',
    locations: [
      { name: 'Halifax', ssKpa: 1.9, srKpa: 0.6 },
      { name: 'Sydney', ssKpa: 2.3, srKpa: 0.6 },
    ],
  },
  {
    name: 'Prince Edward Island',
    locations: [
      { name: 'Charlottetown', ssKpa: 2.7, srKpa: 0.6 },
      { name: 'Summerside', ssKpa: 3.1, srKpa: 0.6 },
    ],
  },
  {
    name: 'Newfoundland and Labrador',
    locations: [
      { name: "St. John's", ssKpa: 2.9, srKpa: 0.7 },
      { name: 'Corner Brook', ssKpa: 3.7, srKpa: 0.6 },
      { name: 'Happy Valley-Goose Bay', ssKpa: 5.3, srKpa: 0.4 },
    ],
  },
  {
    name: 'Yukon',
    locations: [
      { name: 'Whitehorse', ssKpa: 2.0, srKpa: 0.1 },
      { name: 'Dawson', ssKpa: 2.9, srKpa: 0.1 },
    ],
  },
  {
    name: 'Northwest Territories',
    locations: [
      { name: 'Yellowknife', ssKpa: 2.2, srKpa: 0.1 },
      { name: 'Inuvik', ssKpa: 3.1, srKpa: 0.1 },
    ],
  },
  {
    name: 'Nunavut',
    locations: [
      { name: 'Iqaluit', ssKpa: 2.9, srKpa: 0.2 },
      { name: 'Rankin Inlet', ssKpa: 3.0, srKpa: 0.2 },
    ],
  },
] as const;

export const DEFAULT_PROVINCE = 'British Columbia';
export const DEFAULT_LOCATION = '100 Mile House';
