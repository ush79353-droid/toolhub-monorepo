import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MULCH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mulch-understanding', label: 'Understanding mulch' },
  { id: 'mulch-how-much', label: 'How much mulch do I need?' },
  { id: 'mulch-benefits', label: 'The benefits of mulch' },
  { id: 'mulch-types', label: 'Types of mulch' },
  { id: 'mulch-related', label: 'Related calculators' },
  { id: 'mulch-faq', label: 'FAQs' },
];

export const MULCH_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate mulch volume?',
    answer:
      'Convert the coverage area to square meters and the layer depth to meters, then multiply: volume (m³) = area × depth. Convert to cubic feet, yards, or liters as needed.',
  },
  {
    question: 'How thick should mulch be?',
    answer:
      'Many beds use about 5–8 cm (2–3 in), but the right depth depends on material and site. Too deep a layer can stress plants—follow product guidance.',
  },
  {
    question: 'Should I buy extra mulch?',
    answer:
      'Irregular beds, slopes, and settling often need a little extra. The calculator gives bare coverage; add your own waste allowance if desired.',
  },
  {
    question: 'Does price require a currency?',
    answer:
      'Enter a numeric price per volume unit. The tool multiplies converted volume by that unit price without assuming a specific currency symbol.',
  },
];
