import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { PITCH_RISES, slopeTableRow } from './calculation';

export const ROOF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'roof-understanding', label: 'Understanding roofing area' },
  { id: 'roof-materials', label: 'Common roofing materials' },
  { id: 'roof-pitch', label: 'Roof pitch' },
  { id: 'roof-table', label: 'Typical slope correction factors' },
  { id: 'roof-related', label: 'Related calculators' },
  { id: 'roof-faq', label: 'FAQs' },
];

export const SLOPE_TABLE = PITCH_RISES.filter((r) => r >= 1).map(slopeTableRow);

export const ROOF_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert roof pitch to an angle?',
    answer:
      'Angle = arctan(rise/run). For 6/12, arctan(6/12) ≈ 26.57°. The Roof Angle tab uses the same slope factor as 1/cos(θ).',
  },
  {
    question: 'Why can’t eaves always change the roof area?',
    answer:
      'Overhang expands length and width. With only total base area, L and W are unknown. Enable approximate square footprint for an estimate, or measure each plane.',
  },
  {
    question: 'What waste allowance should I use?',
    answer:
      'Many projects plan about 10% extra for cuts and waste, but complex roofs, valleys, and starter courses can need more. Follow manufacturer guidance.',
  },
  {
    question: 'Does material area equal the number of shingles?',
    answer:
      'No. Material area is surface coverage. Package counts need coverage-per-package (or bundle) from the product data sheet.',
  },
];
