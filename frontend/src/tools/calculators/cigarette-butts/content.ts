import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CIGARETTE_BUTTS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const CIGARETTE_BUTTS_FAQS = [
  {
    question: 'How fast are butts collected?',
    answer:
      'Omni area presets set butts per hour (e.g. heavily polluted city park = 375/h).',
  },
  {
    question: 'Are the toxicity numbers medical advice?',
    answer:
      'No. They are Omni illustrative proxies only and must not be treated as clinical claims.',
  },
] as const;
