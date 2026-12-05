import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'pb-rules',
    label: 'Rules for building a pyramid in Minecraft',
  },
  {
    id: 'pb-dims',
    label: 'Minecraft pyramid dimensions, height, and total blocks required',
  },
  {
    id: 'pb-how-use',
    label: 'How to use this pyramid block calculator',
  },
  {
    id: 'pb-build',
    label: 'How to build a pyramid in Minecraft',
  },
];

export const PB_FAQS: readonly FAQItem[] = [
  {
    question: 'How many blocks for a 9×9 pyramid?',
    answer:
      'With five tiers (9²+7²+5²+3²+1²) you need 165 solid blocks for a filled stepped pyramid.',
  },
  {
    question: 'What is the maximum height for a base?',
    answer:
      'H ≤ ⌊(B+1)/2⌋ so the top tier is at least 1×1. For B=9, max height is 5.',
  },
  {
    question: 'Does this count hollow pyramids?',
    answer:
      'No—this engine counts solid filled square tiers. Hollow shells need a different formula.',
  },
];
