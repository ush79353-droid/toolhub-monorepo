/**
 * Olga Tokarczuk — English editions used as reading-plan references.
 * Page counts are publisher-listed pages for the named edition (not universal).
 * Ratings are omitted (no fabricated scores).
 *
 * Sources (publisher pages / bibliography):
 * - Riverhead: Flights 416; Drive Your Plow 288; Books of Jacob 992; Empusium 320;
 *   House of Day, House of Night 336; Primeval and Other Times 288
 * - Polish first-publication years from public bibliography listings
 */

export interface OlgaBook {
  id: string;
  title: string;
  originalTitle: string;
  /** First Polish book publication year. */
  publicationYear: number;
  pages: number;
  editionNote: string;
  translator: string;
  /** Optional; omitted when no verified score is bundled. */
  rating?: number;
}

export const OLGA_BOOKS: readonly OlgaBook[] = [
  {
    id: 'primeval',
    title: 'Primeval and Other Times',
    originalTitle: 'Prawiek i inne czasy',
    publicationYear: 1996,
    pages: 288,
    editionNote: 'Riverhead hardcover listing (288 pp.)',
    translator: 'Antonia Lloyd-Jones',
  },
  {
    id: 'house-day-night',
    title: 'House of Day, House of Night',
    originalTitle: 'Dom dzienny, dom nocny',
    publicationYear: 1998,
    pages: 336,
    editionNote: 'Riverhead listing (336 pp.)',
    translator: 'Antonia Lloyd-Jones',
  },
  {
    id: 'flights',
    title: 'Flights',
    originalTitle: 'Bieguni',
    publicationYear: 2007,
    pages: 416,
    editionNote: 'Riverhead paperback (416 pp.)',
    translator: 'Jennifer Croft',
  },
  {
    id: 'drive-your-plow',
    title: 'Drive Your Plow Over the Bones of the Dead',
    originalTitle: 'Prowadź swój pług przez kości umarłych',
    publicationYear: 2009,
    pages: 288,
    editionNote: 'Riverhead paperback (288 pp.)',
    translator: 'Antonia Lloyd-Jones',
  },
  {
    id: 'books-of-jacob',
    title: 'The Books of Jacob',
    originalTitle: 'Księgi Jakubowe',
    publicationYear: 2014,
    pages: 992,
    editionNote: 'Riverhead (992 pp.)',
    translator: 'Jennifer Croft',
  },
  {
    id: 'empusium',
    title: 'The Empusium',
    originalTitle: 'Empuzjon',
    publicationYear: 2022,
    pages: 320,
    editionNote: 'Riverhead (320 pp.)',
    translator: 'Antonia Lloyd-Jones',
  },
] as const;

export const BOOK_DATA_NOTE =
  'Catalog lists English translations with publisher-stated page counts for the named editions. Other formats differ. Untranslated Polish titles are not included. Ratings are not bundled—rating sorts fall back to publication year.';
