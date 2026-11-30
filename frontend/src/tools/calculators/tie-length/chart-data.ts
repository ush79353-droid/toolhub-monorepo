/**
 * Necktie length reference chart — same category bands as the calculator.
 */

import { CATEGORY_RANGES_MM, type TieCategory } from './types';
import { fmt } from './calculation';

export interface ChartRow {
  heightLabel: string;
  heightMinMm: number;
  heightMaxMm: number;
  startingCategory: TieCategory;
  lengthLabelCm: string;
  lengthLabelIn: string;
  note: string;
}

function bandLabel(cat: TieCategory): { cm: string; in: string } {
  const r = CATEGORY_RANGES_MM[cat];
  return {
    cm: `${fmt(r.min / 10, 0)}–${fmt(r.max / 10, 0)} cm`,
    in: `${fmt(r.min / 25.4, 0)}–${fmt(r.max / 25.4, 0)} in`,
  };
}

export const TIE_LENGTH_CHART: readonly ChartRow[] = (
  [
    {
      heightLabel: 'Under 165 cm (≈5′5″)',
      heightMinMm: 0,
      heightMaxMm: 1650,
      startingCategory: 'shorter' as TieCategory,
      note: 'Often shorter or standard; confirm with torso',
    },
    {
      heightLabel: '165–185 cm (≈5′5″–6′1″)',
      heightMinMm: 1650,
      heightMaxMm: 1850,
      startingCategory: 'standard' as TieCategory,
      note: 'Typical standard retail band',
    },
    {
      heightLabel: '185–195 cm (≈6′1″–6′5″)',
      heightMinMm: 1850,
      heightMaxMm: 1950,
      startingCategory: 'extra-long' as TieCategory,
      note: 'Evaluate standard vs extra-long',
    },
    {
      heightLabel: 'Over 195 cm (≈6′5″+)',
      heightMinMm: 1950,
      heightMaxMm: 9999,
      startingCategory: 'extra-extra-long' as TieCategory,
      note: 'Extra-long or longer often needed',
    },
  ] as const
).map((row) => {
  const b = bandLabel(row.startingCategory);
  return {
    ...row,
    lengthLabelCm: b.cm,
    lengthLabelIn: b.in,
  };
});

export const TIE_CATEGORY_CHART: readonly {
  category: TieCategory;
  label: string;
  cm: string;
  inches: string;
}[] = (
  ['shorter', 'standard', 'extra-long', 'extra-extra-long'] as TieCategory[]
).map((category) => {
  const b = bandLabel(category);
  const labels = {
    shorter: 'Shorter tie',
    standard: 'Standard tie',
    'extra-long': 'Extra-long tie',
    'extra-extra-long': 'Extra-extra-long tie',
  } as const;
  return {
    category,
    label: labels[category],
    cm: b.cm,
    inches: b.in,
  };
});
