/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three Witcher books at normal speed',
  inputs: {
    startDate: '2026-01-01',
    minutesPerPage: 2,
    dailyReadingMinutes: 60,
    orderedIds: ['last-wish', 'sword-destiny', 'blood-elves'] as const,
    bookPages: {
      'last-wish': 300,
      'sword-destiny': 350,
      'blood-elves': 320,
    },
    completedBookIds: [] as const,
    currentBookPagesRead: 0,
    readingWeekdays: [true, true, true, true, true, true, true] as const,
    breakDays: 0,
  },
  outputs: {
    totalBooks: 3,
    completedBooks: 0,
    remainingBooks: 3,
    totalPages: 970,
    completedPages: 0,
    remainingPages: 970,
    minutesPerPage: 2,
    dailyReadingMinutes: 60,
    totalReadingMinutes: 1940,
    remainingReadingMinutes: 1940,
    totalReadingHours: 32.33,
    estimatedReadingDays: 33,
    estimatedFinishDate: '2026-02-02',
    progressPercentage: 0,
    startDate: '2026-01-01',
    schedule: [
      {
        id: 'last-wish',
        title: 'The Last Wish',
        pages: 300,
        remainingPages: 300,
        readingMinutes: 600,
        estimatedDays: 10,
        completionDate: '2026-01-10',
        orderIndex: 1,
        completed: false,
      },
      {
        id: 'sword-destiny',
        title: 'Sword of Destiny',
        pages: 350,
        remainingPages: 350,
        readingMinutes: 700,
        estimatedDays: 12,
        completionDate: '2026-01-22',
        orderIndex: 2,
        completed: false,
      },
      {
        id: 'blood-elves',
        title: 'Blood of Elves',
        pages: 320,
        remainingPages: 320,
        readingMinutes: 640,
        estimatedDays: 11,
        completionDate: '2026-02-02',
        orderIndex: 3,
        completed: false,
      },
    ],
  },
  prose:
    'Reading The Last Wish, Sword of Destiny, and Blood of Elves (970 pages) at 2 min/page and 60 min/day from 2026-01-01 takes 33 reading days and finishes on 2026-02-02.',
} as const;
