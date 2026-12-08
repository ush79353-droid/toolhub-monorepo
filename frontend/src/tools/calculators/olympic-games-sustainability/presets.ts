/** Omni Olympic Sustainability Model scores (Müller et al. 2021 + Paris 2024). */

export type OlympicSeason = 'summer' | 'winter';

export type SustainabilityZone = 'red' | 'orange' | 'yellow';

export interface OlympicGamesRow {
  id: string;
  name: string;
  season: OlympicSeason;
  /** Dimension averages 0–100 (Omni dataset). */
  ecological: number;
  social: number;
  economic: number;
  /** Published total = mean of the three dimensions. */
  total: number;
  /** 1 = most sustainable in Omni podium. */
  rank: number;
  zone: SustainabilityZone;
}

export const OLYMPIC_GAMES: readonly OlympicGamesRow[] = [
  {
    id: 'paris-2024',
    name: 'Paris 2024',
    season: 'summer',
    ecological: 33.33,
    social: 26.67,
    economic: 60,
    total: 40,
    rank: 11,
    zone: 'orange',
  },
  {
    id: 'beijing-2022',
    name: 'Beijing 2022',
    season: 'winter',
    ecological: 33.33,
    social: 6.67,
    economic: 60,
    total: 33.33,
    rank: 15,
    zone: 'orange',
  },
  {
    id: 'tokyo-2020',
    name: 'Tokyo 2020',
    season: 'summer',
    ecological: 26.67,
    social: 53.33,
    economic: 13.33,
    total: 31.11,
    rank: 16,
    zone: 'orange',
  },
  {
    id: 'pyeongchang-2018',
    name: 'PyeongChang 2018',
    season: 'winter',
    ecological: 40,
    social: 60,
    economic: 60,
    total: 53.33,
    rank: 4,
    zone: 'yellow',
  },
  {
    id: 'rio-2016',
    name: 'Rio de Janeiro 2016',
    season: 'summer',
    ecological: 33.33,
    social: 26.67,
    economic: 26.67,
    total: 28.89,
    rank: 17,
    zone: 'orange',
  },
  {
    id: 'sochi-2014',
    name: 'Sochi 2014',
    season: 'winter',
    ecological: 26.67,
    social: 26.67,
    economic: 20,
    total: 24.44,
    rank: 18,
    zone: 'red',
  },
  {
    id: 'london-2012',
    name: 'London 2012',
    season: 'summer',
    ecological: 40,
    social: 40,
    economic: 40,
    total: 40,
    rank: 14,
    zone: 'orange',
  },
  {
    id: 'vancouver-2010',
    name: 'Vancouver 2010',
    season: 'winter',
    ecological: 33.33,
    social: 40,
    economic: 73.33,
    total: 48.89,
    rank: 8,
    zone: 'orange',
  },
  {
    id: 'beijing-2008',
    name: 'Beijing 2008',
    season: 'summer',
    ecological: 26.67,
    social: 53.33,
    economic: 60,
    total: 46.67,
    rank: 9,
    zone: 'orange',
  },
  {
    id: 'torino-2006',
    name: 'Torino 2006',
    season: 'winter',
    ecological: 53.33,
    social: 60,
    economic: 40,
    total: 51.11,
    rank: 5,
    zone: 'yellow',
  },
  {
    id: 'athens-2004',
    name: 'Athens 2004',
    season: 'summer',
    ecological: 60,
    social: 33.33,
    economic: 40,
    total: 44.44,
    rank: 10,
    zone: 'orange',
  },
  {
    id: 'salt-lake-city-2002',
    name: 'Salt Lake City 2002',
    season: 'winter',
    ecological: 60,
    social: 73.33,
    economic: 80,
    total: 71.11,
    rank: 1,
    zone: 'yellow',
  },
  {
    id: 'sydney-2000',
    name: 'Sydney 2000',
    season: 'summer',
    ecological: 40,
    social: 60,
    economic: 53.33,
    total: 51.11,
    rank: 7,
    zone: 'yellow',
  },
  {
    id: 'nagano-1998',
    name: 'Nagano 1998',
    season: 'winter',
    ecological: 33.33,
    social: 46.67,
    economic: 40,
    total: 40,
    rank: 13,
    zone: 'orange',
  },
  {
    id: 'atlanta-1996',
    name: 'Atlanta 1996',
    season: 'summer',
    ecological: 33.33,
    social: 60,
    economic: 60,
    total: 51.11,
    rank: 6,
    zone: 'yellow',
  },
  {
    id: 'lillehammer-1994',
    name: 'Lillehammer 1994',
    season: 'winter',
    ecological: 53.33,
    social: 33.33,
    economic: 33.33,
    total: 40,
    rank: 12,
    zone: 'orange',
  },
  {
    id: 'barcelona-1992',
    name: 'Barcelona 1992',
    season: 'summer',
    ecological: 73.33,
    social: 60,
    economic: 33.33,
    total: 55.56,
    rank: 2,
    zone: 'yellow',
  },
  {
    id: 'albertville-1992',
    name: 'Albertville 1992',
    season: 'winter',
    ecological: 73.33,
    social: 26.67,
    economic: 60,
    total: 53.33,
    rank: 3,
    zone: 'yellow',
  },
] as const;

export type OlympicGamesId = (typeof OLYMPIC_GAMES)[number]['id'];

export function findOlympicGames(id: string): OlympicGamesRow | undefined {
  return OLYMPIC_GAMES.find((g) => g.id === id);
}
