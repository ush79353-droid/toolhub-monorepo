import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'sb-age',
    label: 'How to adjust the amount of sand to the age of the child?',
  },
  { id: 'sb-use', label: 'How to use the sandbox calculator?' },
  { id: 'sb-round', label: 'How to calculate the volume of a round sandbox?' },
  {
    id: 'sb-rect',
    label: 'How to calculate the volume of a 4-sided sandbox?',
  },
  {
    id: 'sb-pent',
    label: 'How to calculate the volume of a pentagonal sandbox?',
  },
  {
    id: 'sb-hex',
    label: 'How to calculate the volume of a hexagonal sandbox?',
  },
  { id: 'sb-sand', label: 'How much sand to fill a sandbox?' },
  { id: 'sb-bags', label: 'How many bags of sand for a sandbox?' },
];

export const SB_FAQS: readonly FAQItem[] = [
  {
    question: 'Why round bags up?',
    answer:
      'Partial bags are not sold that way in practice. Ceiling rounding ensures you buy enough sand for the calculated mass under the chosen density and bag weight.',
  },
  {
    question: 'Are age depths safety standards?',
    answer:
      'No. The listed depths are planning recommendations from this calculator’s reference table. Construction, drainage, and local guidance still matter.',
  },
];
