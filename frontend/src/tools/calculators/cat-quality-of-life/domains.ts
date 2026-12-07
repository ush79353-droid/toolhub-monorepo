import type { QolDomainId } from './types';

export interface QolDomain {
  id: QolDomainId;
  label: string;
  hint: string;
}

/** Villalobos HHHHHMM Quality of Life Scale domains (Omni cat QoL). */
export const QOL_DOMAINS: readonly QolDomain[] = [
  {
    id: 'hurt',
    label: 'Hurt',
    hint: 'Pain control and ability to breathe',
  },
  {
    id: 'hunger',
    label: 'Hunger',
    hint: 'Eating enough nutritious food',
  },
  {
    id: 'hydration',
    label: 'Hydration',
    hint: 'Adequate fluid intake',
  },
  {
    id: 'hygiene',
    label: 'Hygiene',
    hint: 'Can be kept clean, especially after elimination',
  },
  {
    id: 'happiness',
    label: 'Happiness',
    hint: 'Enjoys favorite activities; responds to family',
  },
  {
    id: 'mobility',
    label: 'Mobility',
    hint: 'Can get up and move with or without assistance',
  },
  {
    id: 'moreGoodDays',
    label: 'More good days than bad',
    hint: 'Good days should outweigh bad days',
  },
] as const;
