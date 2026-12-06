import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SHIPLAP_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Shiplap Coverage' },
  { id: 'formula', label: 'Board Count Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SHIPLAP_FAQS = [
  {
    question: 'How are boards counted?',
    answer:
      'Board area is width × length. Boards needed = ceil(project area ÷ board area). Optional waste (default 5%) multiplies the area before ceiling.',
  },
] as const;
