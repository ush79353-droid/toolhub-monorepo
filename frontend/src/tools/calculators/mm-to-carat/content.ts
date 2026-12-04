import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MM_TO_CARAT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mm-to-carat', label: 'Diamond mm to Carat Conversion' },
  { id: 'how-to', label: 'How to Use the mm to Carat Calculator?' },
  {
    id: 'corrections',
    label: 'Shape Correction and Girdle Thickness Factors in mm to ct Conversion',
  },
  { id: 'related', label: 'More Diamond Tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const MM_TO_CARAT_FAQS: readonly FAQItem[] = [
  {
    question:
      'How do I convert a round diamond of diameter 6 mm and depth of 2 mm to carats?',
    answer:
      'Use the basic round approximation: diameter² × depth × 0.0061. For 6 mm × 2 mm: 6 × 6 × 2 × 0.0061 = 0.4392 ct (about 0.439 ct). Optional girdle or shape/weight corrections can adjust this estimate further. It is not a laboratory scale reading.',
  },
  {
    question: 'How many mm are two carats?',
    answer:
      'There is no single millimeter measurement for two carats. Physical size depends on shape, length, width, depth, and cut proportions. A two-carat round and a two-carat oval can have different outline dimensions.',
  },
  {
    question: 'How many grams are in one carat?',
    answer: 'One carat equals 0.2 grams (200 milligrams).',
  },
  {
    question: 'Can I convert millimeters directly into carats?',
    answer:
      'No. Millimeters measure length and carats measure mass. You need a shape-specific dimension-based estimation formula (and optional correction factors), not a universal mm→ct constant.',
  },
  {
    question: 'Does diamond shape affect carat weight?',
    answer:
      'Yes. Different shapes distribute material differently and use different volumetric coefficients in the estimate.',
  },
  {
    question: 'Does girdle thickness affect diamond weight?',
    answer:
      'Yes. Girdle thickness contributes to overall structure and can change the estimated weight even when outline dimensions look the same.',
  },
  {
    question: 'Is the calculated carat weight exact?',
    answer:
      'No. This calculator provides an estimate. Actual weight should be determined with a precision scale or laboratory report.',
  },
  {
    question:
      'Why can two diamonds with identical millimeter measurements have different weights?',
    answer:
      'Depth distribution, girdle thickness, cut proportions, and other physical differences can change mass even when some outline measurements match.',
  },
];
