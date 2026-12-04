import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DIAMOND_CARAT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label: 'How to calculate the carats of a diamond?',
  },
  {
    id: 'adjustments',
    label: 'Girdle thickness, weight correction, and adjustment factor',
  },
  { id: 'related', label: 'Other similar tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const DIAMOND_CARAT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the weight in carat of an 8 × 6 mm diamond?',
    answer:
      'Length and width alone are not enough. Estimated weight also depends on diamond shape and depth (plus optional GT/WC/AF multipliers). Enter the shape, 8 mm length, 6 mm width, and measured depth to get an estimate.',
  },
  {
    question: 'How big is a 2-carat diamond?',
    answer:
      'Carat measures weight, not a fixed face-up size. A 2-carat stone’s apparent size depends on shape, length, width, depth, and cut proportions—there is no single universal diameter for every shape.',
  },
  {
    question: 'How many milligrams are in one carat?',
    answer: 'One carat equals exactly 200 milligrams (0.2 grams).',
  },
  {
    question: 'Does diamond shape affect carat weight?',
    answer:
      'Yes. Different shapes distribute material differently, so each shape uses its own volumetric coefficient in the estimate.',
  },
  {
    question:
      'Can two diamonds have the same dimensions but different carat weights?',
    answer:
      'Yes. Depth distribution, girdle thickness, proportions, and other physical characteristics can differ even when outline measurements look similar.',
  },
  {
    question: 'Is the calculated carat weight exact?',
    answer:
      'No. A dimension-based calculator provides an estimate. Actual weight should be measured on an appropriate precision scale or laboratory report.',
  },
  {
    question: 'Which measurements do I need for the calculator?',
    answer:
      'Provide depth and, for round stones, average diameter; for fancy shapes, length and width—all in millimeters by default (cm/in convert to mm internally). Optional GT, WC, and AF multipliers default to neutral values of 1 when left blank or at Medium girdle.',
  },
];
