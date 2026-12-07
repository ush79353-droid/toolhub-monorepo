export type DogQolDomainId =
  | 'mobility'
  | 'nutrition'
  | 'hydration'
  | 'elimination'
  | 'interaction'
  | 'favoriteThings';

export interface DogQolOption {
  value: 0 | 1 | 2;
  label: string;
}

export interface DogQolDomain {
  id: DogQolDomainId;
  label: string;
  options: readonly DogQolOption[];
}

/** Omni Dog Quality of Life — six domains scored 0–2 each. */
export const DOG_QOL_DOMAINS: readonly DogQolDomain[] = [
  {
    id: 'mobility',
    label: 'Mobility',
    options: [
      { value: 0, label: 'Bare minimum' },
      { value: 1, label: 'Poor' },
      { value: 2, label: 'Good' },
    ],
  },
  {
    id: 'nutrition',
    label: 'Nutrition (food intake)',
    options: [
      { value: 0, label: 'None' },
      { value: 1, label: 'Poor or requires hand feeding' },
      { value: 2, label: 'Good' },
    ],
  },
  {
    id: 'hydration',
    label: 'Hydration (water intake)',
    options: [
      { value: 0, label: 'No intake (not drinking)' },
      { value: 1, label: 'Poor or increased intake' },
      { value: 2, label: 'Adequate intake' },
    ],
  },
  {
    id: 'elimination',
    label: 'Urination and defecation',
    options: [
      { value: 0, label: 'None' },
      { value: 1, label: 'Reduced or irregular' },
      { value: 2, label: 'Normal' },
    ],
  },
  {
    id: 'interaction',
    label: 'Interaction and attitude',
    options: [
      { value: 0, label: 'Hides in the closet or under the bed' },
      { value: 1, label: 'Some Interaction' },
      { value: 2, label: 'Interacts normally' },
    ],
  },
  {
    id: 'favoriteThings',
    label: 'Favorite things',
    options: [
      {
        value: 0,
        label: 'No interest in favorite toys and activities',
      },
      { value: 1, label: 'Decrease of interest' },
      { value: 2, label: 'Normal enthusiasm' },
    ],
  },
] as const;
