export type EreaderDevice = 'epaper' | 'tablet' | 'phone';

export interface BooksVsEbooksInput {
  device: EreaderDevice;
  lifetimeYears: string;
  booksPerMonth: string;
  magazines: boolean;
  magazinesPerMonth: string;
  newspapers: boolean;
  newspapersPerMonth: string;
}

export interface BooksVsEbooksResult {
  lifetimeBooks: number;
  lifetimeMagazines: number;
  lifetimeNewspapers: number;
  deviceCarbonKg: number;
  co2ReductionKg: number;
  treesEquivalent: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BooksVsEbooksFieldErrors = Partial<
  Record<keyof BooksVsEbooksInput | 'form', string>
>;

export function createDefaultInput(): BooksVsEbooksInput {
  return {
    device: 'epaper',
    lifetimeYears: '4',
    booksPerMonth: '',
    magazines: false,
    magazinesPerMonth: '',
    newspapers: false,
    newspapersPerMonth: '',
  };
}

export function createEmptyInput(): BooksVsEbooksInput {
  return createDefaultInput();
}
