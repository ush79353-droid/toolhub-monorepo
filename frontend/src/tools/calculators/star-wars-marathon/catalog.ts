/**
 * Star Wars marathon catalog — theatrical movie runtimes + labeled TV estimates.
 * Independent fan planner; not affiliated with Lucasfilm or Disney.
 */

export type StarWarsContentType =
  | 'movie'
  | 'animated-movie'
  | 'live-action-series'
  | 'animated-series';

export type RuntimeVerification = 'theatrical-cited' | 'series-estimate';

export interface StarWarsContent {
  id: string;
  title: string;
  type: StarWarsContentType;
  releaseYear: number;
  /** Approximate in-universe / fan-list order (lower = earlier). Title-level only. */
  timelineOrder: number;
  /** Skywalker episode number when applicable (1–9). */
  episodeNumber?: number;
  seasonCount?: number;
  episodeCount?: number;
  totalRuntimeMinutes: number;
  runtimeIsEstimate: boolean;
  verification: RuntimeVerification;
  sagaGroup: string;
  sourceNotes: string;
}

/**
 * Theatrical runtimes (minutes, with credits) commonly listed for Lucasfilm releases.
 * Series totals are rounded binge estimates—override in the UI if your stream differs.
 */
export const STAR_WARS_CATALOG: readonly StarWarsContent[] = [
  {
    id: 'ep4',
    title: 'Episode IV — A New Hope',
    type: 'movie',
    releaseYear: 1977,
    timelineOrder: 70,
    episodeNumber: 4,
    totalRuntimeMinutes: 121,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'original',
    sourceNotes: 'Common theatrical listing ~121 min',
  },
  {
    id: 'ep5',
    title: 'Episode V — The Empire Strikes Back',
    type: 'movie',
    releaseYear: 1980,
    timelineOrder: 80,
    episodeNumber: 5,
    totalRuntimeMinutes: 124,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'original',
    sourceNotes: 'Common theatrical listing ~124 min',
  },
  {
    id: 'ep6',
    title: 'Episode VI — Return of the Jedi',
    type: 'movie',
    releaseYear: 1983,
    timelineOrder: 90,
    episodeNumber: 6,
    totalRuntimeMinutes: 131,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'original',
    sourceNotes: 'Common theatrical listing ~131 min',
  },
  {
    id: 'ep1',
    title: 'Episode I — The Phantom Menace',
    type: 'movie',
    releaseYear: 1999,
    timelineOrder: 10,
    episodeNumber: 1,
    totalRuntimeMinutes: 136,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'prequel',
    sourceNotes: 'Common theatrical listing ~136 min',
  },
  {
    id: 'ep2',
    title: 'Episode II — Attack of the Clones',
    type: 'movie',
    releaseYear: 2002,
    timelineOrder: 20,
    episodeNumber: 2,
    totalRuntimeMinutes: 142,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'prequel',
    sourceNotes: 'Common theatrical listing ~142 min',
  },
  {
    id: 'ep3',
    title: 'Episode III — Revenge of the Sith',
    type: 'movie',
    releaseYear: 2005,
    timelineOrder: 40,
    episodeNumber: 3,
    totalRuntimeMinutes: 140,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'prequel',
    sourceNotes: 'Common theatrical listing ~140 min',
  },
  {
    id: 'clone-wars-film',
    title: 'Star Wars: The Clone Wars (2008 film)',
    type: 'animated-movie',
    releaseYear: 2008,
    timelineOrder: 25,
    totalRuntimeMinutes: 98,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'animated',
    sourceNotes: 'Theatrical ~98 min (1h 38m)',
  },
  {
    id: 'ep7',
    title: 'Episode VII — The Force Awakens',
    type: 'movie',
    releaseYear: 2015,
    timelineOrder: 100,
    episodeNumber: 7,
    totalRuntimeMinutes: 138,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'sequel',
    sourceNotes: 'Common theatrical listing ~138 min',
  },
  {
    id: 'rogue-one',
    title: 'Rogue One: A Star Wars Story',
    type: 'movie',
    releaseYear: 2016,
    timelineOrder: 65,
    totalRuntimeMinutes: 133,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'standalone',
    sourceNotes: 'Common theatrical listing ~133 min',
  },
  {
    id: 'ep8',
    title: 'Episode VIII — The Last Jedi',
    type: 'movie',
    releaseYear: 2017,
    timelineOrder: 110,
    episodeNumber: 8,
    totalRuntimeMinutes: 152,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'sequel',
    sourceNotes: 'Common theatrical listing ~152 min',
  },
  {
    id: 'solo',
    title: 'Solo: A Star Wars Story',
    type: 'movie',
    releaseYear: 2018,
    timelineOrder: 50,
    totalRuntimeMinutes: 135,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'standalone',
    sourceNotes: 'Common theatrical listing ~135 min',
  },
  {
    id: 'ep9',
    title: 'Episode IX — The Rise of Skywalker',
    type: 'movie',
    releaseYear: 2019,
    timelineOrder: 120,
    episodeNumber: 9,
    totalRuntimeMinutes: 142,
    runtimeIsEstimate: false,
    verification: 'theatrical-cited',
    sagaGroup: 'sequel',
    sourceNotes: 'Common theatrical listing ~142 min',
  },
  // TV — estimates (aggregated episode lengths; streams vary)
  {
    id: 'clone-wars-series',
    title: 'Star Wars: The Clone Wars (series)',
    type: 'animated-series',
    releaseYear: 2008,
    timelineOrder: 30,
    seasonCount: 7,
    episodeCount: 133,
    totalRuntimeMinutes: 3009,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'animated',
    sourceNotes: 'Estimate ~50h 9m across 133 episodes; not frame-exact',
  },
  {
    id: 'rebels',
    title: 'Star Wars Rebels',
    type: 'animated-series',
    releaseYear: 2014,
    timelineOrder: 55,
    seasonCount: 4,
    episodeCount: 75,
    totalRuntimeMinutes: 1706,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'animated',
    sourceNotes: 'Estimate ~28h 26m full series',
  },
  {
    id: 'resistance',
    title: 'Star Wars Resistance',
    type: 'animated-series',
    releaseYear: 2018,
    timelineOrder: 95,
    seasonCount: 2,
    episodeCount: 40,
    totalRuntimeMinutes: 939,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'animated',
    sourceNotes: 'Estimate ~15h 39m',
  },
  {
    id: 'mandalorian',
    title: 'The Mandalorian',
    type: 'live-action-series',
    releaseYear: 2019,
    timelineOrder: 105,
    seasonCount: 3,
    episodeCount: 24,
    totalRuntimeMinutes: 1041,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'live-action-tv',
    sourceNotes: 'Estimate ~17.4h across 3 seasons',
  },
  {
    id: 'bad-batch',
    title: 'Star Wars: The Bad Batch',
    type: 'animated-series',
    releaseYear: 2021,
    timelineOrder: 45,
    seasonCount: 3,
    episodeCount: 47,
    totalRuntimeMinutes: 893,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'animated',
    sourceNotes: 'Estimate ~14h 53m',
  },
  {
    id: 'boba-fett',
    title: 'The Book of Boba Fett',
    type: 'live-action-series',
    releaseYear: 2021,
    timelineOrder: 106,
    seasonCount: 1,
    episodeCount: 7,
    totalRuntimeMinutes: 328,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'live-action-tv',
    sourceNotes: 'Estimate ~5h 28m',
  },
  {
    id: 'obi-wan',
    title: 'Obi-Wan Kenobi',
    type: 'live-action-series',
    releaseYear: 2022,
    timelineOrder: 60,
    seasonCount: 1,
    episodeCount: 6,
    totalRuntimeMinutes: 243,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'live-action-tv',
    sourceNotes: 'Estimate ~4h 3m',
  },
  {
    id: 'andor',
    title: 'Andor',
    type: 'live-action-series',
    releaseYear: 2022,
    timelineOrder: 58,
    seasonCount: 2,
    episodeCount: 24,
    totalRuntimeMinutes: 1212,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'live-action-tv',
    sourceNotes: 'Estimate ~20h 12m (2 seasons)',
  },
  {
    id: 'tales-jedi',
    title: 'Tales of the Jedi',
    type: 'animated-series',
    releaseYear: 2022,
    timelineOrder: 35,
    seasonCount: 1,
    episodeCount: 6,
    totalRuntimeMinutes: 81,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'animated',
    sourceNotes: 'Estimate ~1h 21m',
  },
  {
    id: 'ahsoka',
    title: 'Ahsoka',
    type: 'live-action-series',
    releaseYear: 2023,
    timelineOrder: 108,
    seasonCount: 1,
    episodeCount: 8,
    totalRuntimeMinutes: 353,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'live-action-tv',
    sourceNotes: 'Estimate ~5h 53m (season 1)',
  },
  {
    id: 'tales-empire',
    title: 'Tales of the Empire',
    type: 'animated-series',
    releaseYear: 2024,
    timelineOrder: 48,
    seasonCount: 1,
    episodeCount: 6,
    totalRuntimeMinutes: 87,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'animated',
    sourceNotes: 'Estimate ~1h 27m',
  },
  {
    id: 'skeleton-crew',
    title: 'Skeleton Crew',
    type: 'live-action-series',
    releaseYear: 2024,
    timelineOrder: 107,
    seasonCount: 1,
    episodeCount: 8,
    totalRuntimeMinutes: 318,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'live-action-tv',
    sourceNotes: 'Estimate ~5h 18m',
  },
  {
    id: 'acolyte',
    title: 'The Acolyte',
    type: 'live-action-series',
    releaseYear: 2024,
    timelineOrder: 5,
    seasonCount: 1,
    episodeCount: 8,
    totalRuntimeMinutes: 324,
    runtimeIsEstimate: true,
    verification: 'series-estimate',
    sagaGroup: 'live-action-tv',
    sourceNotes: 'Estimate ~5h 24m',
  },
] as const;

export const SKYWALKER_SAGA_IDS = [
  'ep1',
  'ep2',
  'ep3',
  'ep4',
  'ep5',
  'ep6',
  'ep7',
  'ep8',
  'ep9',
] as const;

/** Fan “Machete” path: IV → V → II → III → VI (skips Episode I). */
export const MACHETE_ORDER_IDS = [
  'ep4',
  'ep5',
  'ep2',
  'ep3',
  'ep6',
] as const;

export const EPISODE_ORDER_IDS = [
  'ep1',
  'ep2',
  'ep3',
  'ep4',
  'ep5',
  'ep6',
  'ep7',
  'ep8',
  'ep9',
] as const;

export function getContentById(id: string): StarWarsContent | undefined {
  return STAR_WARS_CATALOG.find((c) => c.id === id);
}

export function isMovieLike(c: StarWarsContent): boolean {
  return c.type === 'movie' || c.type === 'animated-movie';
}

export function isSeries(c: StarWarsContent): boolean {
  return c.type === 'live-action-series' || c.type === 'animated-series';
}
