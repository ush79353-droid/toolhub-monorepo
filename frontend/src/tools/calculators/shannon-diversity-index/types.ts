export interface ShannonDiversityIndexInput {
  populations: string[];
  useNaturalLog: boolean;
  /** Used when useNaturalLog is false. */
  logBase: string;
}

export interface ShannonDiversityIndexResult {
  shannon: number;
  evenness: number | null;
  richness: number;
  total: number;
  interpretation: string;
  disclaimer: string;
}

export type ShannonDiversityIndexFieldErrors = Partial<
  Record<'populations' | 'logBase' | 'form', string>
>;

export function createDefaultInput(): ShannonDiversityIndexInput {
  return {
    populations: ['', '', ''],
    useNaturalLog: true,
    logBase: '2.718281828459',
  };
}

export function createEmptyInput(): ShannonDiversityIndexInput {
  return createDefaultInput();
}
