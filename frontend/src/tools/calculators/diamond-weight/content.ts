import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  DIAMOND_SHAPE_LABELS,
  DIAMOND_SHAPES,
  GIRDLE_OPTIONS,
  GIRDLE_FACTOR,
  SHAPE_COEFFICIENT,
} from './types';

export const DW_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-carat', label: 'What is a carat?' },
  { id: 'one-carat-price', label: "What's the 1-carat diamond price?" },
  { id: 'diamond-shapes', label: 'Diamond shapes' },
  { id: 'how-to-calculate', label: 'How to calculate the diamond weight?' },
  {
    id: 'girdle-factors',
    label: 'Girdle thickness and diamond correction factors',
  },
  { id: 'diamond-formulas', label: 'Diamond weight formulas' },
];

export const CARAT_CONVERSION_ROWS: readonly {
  carats: string;
  grams: string;
  mg: string;
}[] = [
  { carats: '0.25 ct', grams: '0.05 g', mg: '50 mg' },
  { carats: '0.50 ct', grams: '0.10 g', mg: '100 mg' },
  { carats: '0.75 ct', grams: '0.15 g', mg: '150 mg' },
  { carats: '1.00 ct', grams: '0.20 g', mg: '200 mg' },
  { carats: '1.50 ct', grams: '0.30 g', mg: '300 mg' },
  { carats: '2.00 ct', grams: '0.40 g', mg: '400 mg' },
];

export const FORMULA_ROWS = DIAMOND_SHAPES.map((shape) => ({
  shape,
  label: DIAMOND_SHAPE_LABELS[shape],
  coefficient: SHAPE_COEFFICIENT[shape],
  formula:
    shape === 'round'
      ? 'Diameter² × Depth × 0.0061 × GT × WC × AF'
      : `L × W × D × ${SHAPE_COEFFICIENT[shape]} × GT × WC × AF`,
}));

export const GIRDLE_ROWS = GIRDLE_OPTIONS.map((o) => ({
  label: o.label,
  factor: GIRDLE_FACTOR[o.value],
}));

export const DW_FAQS: readonly FAQItem[] = [
  {
    question: 'How accurate is a diamond weight calculator?',
    answer:
      'It is an estimate from outline dimensions and trade coefficients. Cut proportions, girdle, culet, and pavilion angles can change actual scale weight. Use a certified lab report or scale for exact mass.',
  },
  {
    question: 'What is the round diamond formula?',
    answer:
      'Estimated carats ≈ diameter(mm)² × depth(mm) × 0.0061, then multiplied by optional girdle and correction factors.',
  },
  {
    question: 'Why do different shapes use different coefficients?',
    answer:
      'Each outline packs volume differently. Square and rectangular cuts typically use higher volumetric coefficients than elongated brilliant outlines.',
  },
  {
    question: 'Does this calculator give diamond price?',
    answer:
      'No. Price depends on the 4Cs, certification, and market conditions. This tool estimates weight only.',
  },
  {
    question: 'Can I enter dimensions in inches?',
    answer:
      'Yes. Choose mm, cm, or in; values convert to millimeters before the formula runs.',
  },
];
