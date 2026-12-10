/**
 * Oscar Marathon catalog — Academy Award–winning feature films with
 * commonly cited theatrical runtimes (minutes, with credits).
 *
 * Sources: widely published theatrical listings (e.g. Wikipedia / studio
 * release notes). Not an official Academy of Motion Picture Arts and Sciences
 * product. Winners only — nominees are not listed as winners.
 */

export type OscarCategory =
  | 'best-picture'
  | 'best-actor'
  | 'best-actress'
  | 'best-director'
  | 'best-supporting-actor'
  | 'best-supporting-actress'
  | 'best-original-screenplay'
  | 'best-adapted-screenplay';

export const OSCAR_CATEGORY_LABELS: Record<OscarCategory, string> = {
  'best-picture': 'Best Picture',
  'best-actor': 'Best Actor',
  'best-actress': 'Best Actress',
  'best-director': 'Best Director',
  'best-supporting-actor': 'Best Supporting Actor',
  'best-supporting-actress': 'Best Supporting Actress',
  'best-original-screenplay': 'Best Original Screenplay',
  'best-adapted-screenplay': 'Best Adapted Screenplay',
};

export interface OscarMovie {
  id: string;
  title: string;
  releaseYear: number;
  /** Ceremony year (often releaseYear + 1 for recent films). */
  oscarYear: number;
  categories: readonly OscarCategory[];
  /** Primary award label for display. */
  awardLabel: string;
  runtimeMinutes: number;
  sourceNotes: string;
}

/**
 * Curated winners with commonly cited theatrical runtimes.
 * Prefer Best Picture winners; include cross-category winners where noted.
 */
export const OSCAR_CATALOG: readonly OscarMovie[] = [
  {
    id: 'casablanca',
    title: 'Casablanca',
    releaseYear: 1942,
    oscarYear: 1944,
    categories: ['best-picture'],
    awardLabel: 'Best Picture (16th Academy Awards)',
    runtimeMinutes: 102,
    sourceNotes: 'Common theatrical listing ~102 min',
  },
  {
    id: 'gone-with-the-wind',
    title: 'Gone with the Wind',
    releaseYear: 1939,
    oscarYear: 1940,
    categories: ['best-picture'],
    awardLabel: 'Best Picture (12th Academy Awards)',
    runtimeMinutes: 238,
    sourceNotes: 'Common theatrical listing ~238 min',
  },
  {
    id: 'on-the-waterfront',
    title: 'On the Waterfront',
    releaseYear: 1954,
    oscarYear: 1955,
    categories: ['best-picture', 'best-actor', 'best-director'],
    awardLabel: 'Best Picture / Actor / Director (27th)',
    runtimeMinutes: 108,
    sourceNotes: 'Common theatrical listing ~108 min',
  },
  {
    id: 'ben-hur',
    title: 'Ben-Hur',
    releaseYear: 1959,
    oscarYear: 1960,
    categories: ['best-picture'],
    awardLabel: 'Best Picture (32nd Academy Awards)',
    runtimeMinutes: 212,
    sourceNotes: 'Common theatrical listing ~212 min',
  },
  {
    id: 'lawrence-of-arabia',
    title: 'Lawrence of Arabia',
    releaseYear: 1962,
    oscarYear: 1963,
    categories: ['best-picture', 'best-director'],
    awardLabel: 'Best Picture / Director (35th)',
    runtimeMinutes: 227,
    sourceNotes: 'Common theatrical listing ~227 min',
  },
  {
    id: 'the-godfather',
    title: 'The Godfather',
    releaseYear: 1972,
    oscarYear: 1973,
    categories: ['best-picture', 'best-actor', 'best-adapted-screenplay'],
    awardLabel: 'Best Picture / Actor / Adapted Screenplay (45th)',
    runtimeMinutes: 175,
    sourceNotes: 'Common theatrical listing ~175 min',
  },
  {
    id: 'the-godfather-part-ii',
    title: 'The Godfather Part II',
    releaseYear: 1974,
    oscarYear: 1975,
    categories: ['best-picture', 'best-director', 'best-adapted-screenplay'],
    awardLabel: 'Best Picture / Director / Adapted Screenplay (47th)',
    runtimeMinutes: 202,
    sourceNotes: 'Common theatrical listing ~202 min',
  },
  {
    id: 'one-flew-over',
    title: "One Flew Over the Cuckoo's Nest",
    releaseYear: 1975,
    oscarYear: 1976,
    categories: ['best-picture', 'best-actor', 'best-actress', 'best-director'],
    awardLabel: 'Best Picture / Actor / Actress / Director (48th)',
    runtimeMinutes: 133,
    sourceNotes: 'Common theatrical listing ~133 min',
  },
  {
    id: 'annie-hall',
    title: 'Annie Hall',
    releaseYear: 1977,
    oscarYear: 1978,
    categories: ['best-picture', 'best-director', 'best-original-screenplay'],
    awardLabel: 'Best Picture / Director / Original Screenplay (50th)',
    runtimeMinutes: 93,
    sourceNotes: 'Common theatrical listing ~93 min',
  },
  {
    id: 'amadeus',
    title: 'Amadeus',
    releaseYear: 1984,
    oscarYear: 1985,
    categories: ['best-picture', 'best-actor', 'best-director'],
    awardLabel: 'Best Picture / Actor / Director (57th)',
    runtimeMinutes: 160,
    sourceNotes: 'Common theatrical listing ~160 min',
  },
  {
    id: 'platoon',
    title: 'Platoon',
    releaseYear: 1986,
    oscarYear: 1987,
    categories: ['best-picture', 'best-director'],
    awardLabel: 'Best Picture / Director (59th)',
    runtimeMinutes: 120,
    sourceNotes: 'Common theatrical listing ~120 min',
  },
  {
    id: 'rain-man',
    title: 'Rain Man',
    releaseYear: 1988,
    oscarYear: 1989,
    categories: ['best-picture', 'best-actor', 'best-director'],
    awardLabel: 'Best Picture / Actor / Director (61st)',
    runtimeMinutes: 133,
    sourceNotes: 'Common theatrical listing ~133 min',
  },
  {
    id: 'silence-of-the-lambs',
    title: 'The Silence of the Lambs',
    releaseYear: 1991,
    oscarYear: 1992,
    categories: ['best-picture', 'best-actor', 'best-actress', 'best-director'],
    awardLabel: 'Best Picture / Actor / Actress / Director (64th)',
    runtimeMinutes: 118,
    sourceNotes: 'Common theatrical listing ~118 min',
  },
  {
    id: 'unforgiven',
    title: 'Unforgiven',
    releaseYear: 1992,
    oscarYear: 1993,
    categories: ['best-picture', 'best-director'],
    awardLabel: 'Best Picture / Director (65th)',
    runtimeMinutes: 130,
    sourceNotes: 'Common theatrical listing ~130 min',
  },
  {
    id: 'schindlers-list',
    title: "Schindler's List",
    releaseYear: 1993,
    oscarYear: 1994,
    categories: ['best-picture', 'best-director', 'best-adapted-screenplay'],
    awardLabel: 'Best Picture / Director / Adapted Screenplay (66th)',
    runtimeMinutes: 195,
    sourceNotes: 'Common theatrical listing ~195 min',
  },
  {
    id: 'forrest-gump',
    title: 'Forrest Gump',
    releaseYear: 1994,
    oscarYear: 1995,
    categories: ['best-picture', 'best-actor', 'best-director'],
    awardLabel: 'Best Picture / Actor / Director (67th)',
    runtimeMinutes: 142,
    sourceNotes: 'Common theatrical listing ~142 min',
  },
  {
    id: 'braveheart',
    title: 'Braveheart',
    releaseYear: 1995,
    oscarYear: 1996,
    categories: ['best-picture', 'best-director'],
    awardLabel: 'Best Picture / Director (68th)',
    runtimeMinutes: 178,
    sourceNotes: 'Common theatrical listing ~178 min',
  },
  {
    id: 'titanic',
    title: 'Titanic',
    releaseYear: 1997,
    oscarYear: 1998,
    categories: ['best-picture', 'best-director'],
    awardLabel: 'Best Picture / Director (70th)',
    runtimeMinutes: 194,
    sourceNotes: 'Common theatrical listing ~194 min',
  },
  {
    id: 'american-beauty',
    title: 'American Beauty',
    releaseYear: 1999,
    oscarYear: 2000,
    categories: ['best-picture', 'best-actor', 'best-director', 'best-original-screenplay'],
    awardLabel: 'Best Picture / Actor / Director / Original Screenplay (72nd)',
    runtimeMinutes: 122,
    sourceNotes: 'Common theatrical listing ~122 min',
  },
  {
    id: 'gladiator',
    title: 'Gladiator',
    releaseYear: 2000,
    oscarYear: 2001,
    categories: ['best-picture', 'best-actor'],
    awardLabel: 'Best Picture / Actor (73rd)',
    runtimeMinutes: 155,
    sourceNotes: 'Common theatrical listing ~155 min',
  },
  {
    id: 'a-beautiful-mind',
    title: 'A Beautiful Mind',
    releaseYear: 2001,
    oscarYear: 2002,
    categories: ['best-picture', 'best-director'],
    awardLabel: 'Best Picture / Director (74th)',
    runtimeMinutes: 135,
    sourceNotes: 'Common theatrical listing ~135 min',
  },
  {
    id: 'chicago',
    title: 'Chicago',
    releaseYear: 2002,
    oscarYear: 2003,
    categories: ['best-picture'],
    awardLabel: 'Best Picture (75th Academy Awards)',
    runtimeMinutes: 113,
    sourceNotes: 'Common theatrical listing ~113 min',
  },
  {
    id: 'lotro-return',
    title: 'The Lord of the Rings: The Return of the King',
    releaseYear: 2003,
    oscarYear: 2004,
    categories: ['best-picture', 'best-director', 'best-adapted-screenplay'],
    awardLabel: 'Best Picture / Director / Adapted Screenplay (76th)',
    runtimeMinutes: 201,
    sourceNotes: 'Common theatrical listing ~201 min',
  },
  {
    id: 'million-dollar-baby',
    title: 'Million Dollar Baby',
    releaseYear: 2004,
    oscarYear: 2005,
    categories: ['best-picture', 'best-actress', 'best-director'],
    awardLabel: 'Best Picture / Actress / Director (77th)',
    runtimeMinutes: 132,
    sourceNotes: 'Common theatrical listing ~132 min',
  },
  {
    id: 'crash',
    title: 'Crash',
    releaseYear: 2004,
    oscarYear: 2006,
    categories: ['best-picture', 'best-original-screenplay'],
    awardLabel: 'Best Picture / Original Screenplay (78th)',
    runtimeMinutes: 112,
    sourceNotes: 'Common theatrical listing ~112 min',
  },
  {
    id: 'the-departed',
    title: 'The Departed',
    releaseYear: 2006,
    oscarYear: 2007,
    categories: ['best-picture', 'best-director', 'best-adapted-screenplay'],
    awardLabel: 'Best Picture / Director / Adapted Screenplay (79th)',
    runtimeMinutes: 151,
    sourceNotes: 'Common theatrical listing ~151 min',
  },
  {
    id: 'no-country',
    title: 'No Country for Old Men',
    releaseYear: 2007,
    oscarYear: 2008,
    categories: ['best-picture', 'best-director', 'best-adapted-screenplay'],
    awardLabel: 'Best Picture / Director / Adapted Screenplay (80th)',
    runtimeMinutes: 122,
    sourceNotes: 'Common theatrical listing ~122 min',
  },
  {
    id: 'slumdog',
    title: 'Slumdog Millionaire',
    releaseYear: 2008,
    oscarYear: 2009,
    categories: ['best-picture', 'best-director'],
    awardLabel: 'Best Picture / Director (81st)',
    runtimeMinutes: 120,
    sourceNotes: 'Common theatrical listing ~120 min',
  },
  {
    id: 'the-hurt-locker',
    title: 'The Hurt Locker',
    releaseYear: 2008,
    oscarYear: 2010,
    categories: ['best-picture', 'best-director', 'best-original-screenplay'],
    awardLabel: 'Best Picture / Director / Original Screenplay (82nd)',
    runtimeMinutes: 131,
    sourceNotes: 'Common theatrical listing ~131 min',
  },
  {
    id: 'kings-speech',
    title: "The King's Speech",
    releaseYear: 2010,
    oscarYear: 2011,
    categories: ['best-picture', 'best-actor', 'best-director', 'best-original-screenplay'],
    awardLabel: 'Best Picture / Actor / Director / Original Screenplay (83rd)',
    runtimeMinutes: 118,
    sourceNotes: 'Common theatrical listing ~118 min',
  },
  {
    id: 'the-artist',
    title: 'The Artist',
    releaseYear: 2011,
    oscarYear: 2012,
    categories: ['best-picture', 'best-actor', 'best-director'],
    awardLabel: 'Best Picture / Actor / Director (84th)',
    runtimeMinutes: 100,
    sourceNotes: 'Common theatrical listing ~100 min',
  },
  {
    id: 'argo',
    title: 'Argo',
    releaseYear: 2012,
    oscarYear: 2013,
    categories: ['best-picture', 'best-adapted-screenplay'],
    awardLabel: 'Best Picture / Adapted Screenplay (85th)',
    runtimeMinutes: 120,
    sourceNotes: 'Common theatrical listing ~120 min',
  },
  {
    id: '12-years',
    title: '12 Years a Slave',
    releaseYear: 2013,
    oscarYear: 2014,
    categories: ['best-picture', 'best-supporting-actress', 'best-adapted-screenplay'],
    awardLabel: 'Best Picture / Supporting Actress / Adapted Screenplay (86th)',
    runtimeMinutes: 134,
    sourceNotes: 'Common theatrical listing ~134 min',
  },
  {
    id: 'birdman',
    title: 'Birdman',
    releaseYear: 2014,
    oscarYear: 2015,
    categories: ['best-picture', 'best-director', 'best-original-screenplay'],
    awardLabel: 'Best Picture / Director / Original Screenplay (87th)',
    runtimeMinutes: 119,
    sourceNotes: 'Common theatrical listing ~119 min',
  },
  {
    id: 'spotlight',
    title: 'Spotlight',
    releaseYear: 2015,
    oscarYear: 2016,
    categories: ['best-picture', 'best-original-screenplay'],
    awardLabel: 'Best Picture / Original Screenplay (88th)',
    runtimeMinutes: 129,
    sourceNotes: 'Common theatrical listing ~129 min',
  },
  {
    id: 'moonlight',
    title: 'Moonlight',
    releaseYear: 2016,
    oscarYear: 2017,
    categories: ['best-picture', 'best-supporting-actor', 'best-adapted-screenplay'],
    awardLabel: 'Best Picture / Supporting Actor / Adapted Screenplay (89th)',
    runtimeMinutes: 111,
    sourceNotes: 'Common theatrical listing ~111 min',
  },
  {
    id: 'the-shape-of-water',
    title: 'The Shape of Water',
    releaseYear: 2017,
    oscarYear: 2018,
    categories: ['best-picture', 'best-director'],
    awardLabel: 'Best Picture / Director (90th)',
    runtimeMinutes: 123,
    sourceNotes: 'Common theatrical listing ~123 min',
  },
  {
    id: 'green-book',
    title: 'Green Book',
    releaseYear: 2018,
    oscarYear: 2019,
    categories: ['best-picture', 'best-supporting-actor', 'best-original-screenplay'],
    awardLabel: 'Best Picture / Supporting Actor / Original Screenplay (91st)',
    runtimeMinutes: 130,
    sourceNotes: 'Common theatrical listing ~130 min',
  },
  {
    id: 'parasite',
    title: 'Parasite',
    releaseYear: 2019,
    oscarYear: 2020,
    categories: ['best-picture', 'best-director', 'best-original-screenplay'],
    awardLabel: 'Best Picture / Director / Original Screenplay (92nd)',
    runtimeMinutes: 132,
    sourceNotes: 'Common theatrical listing ~132 min',
  },
  {
    id: 'nomadland',
    title: 'Nomadland',
    releaseYear: 2020,
    oscarYear: 2021,
    categories: ['best-picture', 'best-actress', 'best-director'],
    awardLabel: 'Best Picture / Actress / Director (93rd)',
    runtimeMinutes: 107,
    sourceNotes: 'Common theatrical listing ~107 min',
  },
  {
    id: 'coda',
    title: 'CODA',
    releaseYear: 2021,
    oscarYear: 2022,
    categories: ['best-picture', 'best-supporting-actor', 'best-adapted-screenplay'],
    awardLabel: 'Best Picture / Supporting Actor / Adapted Screenplay (94th)',
    runtimeMinutes: 111,
    sourceNotes: 'Common theatrical listing ~111 min',
  },
  {
    id: 'everything-everywhere',
    title: 'Everything Everywhere All at Once',
    releaseYear: 2022,
    oscarYear: 2023,
    categories: [
      'best-picture',
      'best-actress',
      'best-supporting-actor',
      'best-supporting-actress',
      'best-director',
      'best-original-screenplay',
    ],
    awardLabel: 'Best Picture + major acting/directing/writing (95th)',
    runtimeMinutes: 139,
    sourceNotes: 'Common theatrical listing ~139 min',
  },
  {
    id: 'oppenheimer',
    title: 'Oppenheimer',
    releaseYear: 2023,
    oscarYear: 2024,
    categories: ['best-picture', 'best-actor', 'best-director'],
    awardLabel: 'Best Picture / Actor / Director (96th)',
    runtimeMinutes: 180,
    sourceNotes: 'Common theatrical listing ~180 min',
  },
  {
    id: 'anora',
    title: 'Anora',
    releaseYear: 2024,
    oscarYear: 2025,
    categories: ['best-picture', 'best-actress', 'best-director', 'best-original-screenplay'],
    awardLabel: 'Best Picture / Actress / Director / Original Screenplay (97th)',
    runtimeMinutes: 139,
    sourceNotes: 'Common theatrical listing ~139 min',
  },
] as const;

export function getMovieById(id: string): OscarMovie | undefined {
  return OSCAR_CATALOG.find((m) => m.id === id);
}

export function filterByCategories(
  categories: readonly OscarCategory[],
): OscarMovie[] {
  if (categories.length === 0) return [...OSCAR_CATALOG];
  return OSCAR_CATALOG.filter((m) =>
    categories.some((c) => m.categories.includes(c)),
  );
}

export function searchMovies(
  query: string,
  category: OscarCategory | 'all' = 'all',
): OscarMovie[] {
  const q = query.trim().toLowerCase();
  const list =
    category === 'all'
      ? [...OSCAR_CATALOG]
      : filterByCategories([category]);
  if (!q) return list;
  return list.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      String(m.releaseYear).includes(q) ||
      String(m.oscarYear).includes(q) ||
      m.awardLabel.toLowerCase().includes(q) ||
      m.categories.some((c) => OSCAR_CATEGORY_LABELS[c].toLowerCase().includes(q)),
  );
}
