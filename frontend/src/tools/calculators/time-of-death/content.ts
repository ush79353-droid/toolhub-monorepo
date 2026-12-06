import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TIME_OF_DEATH_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'Algor mortis' },
  { id: 'formula', label: 'Teaching formula' },
  { id: 'limits', label: 'Limits & uncertainty' },
  { id: 'faq', label: 'FAQ' },
];

export const TIME_OF_DEATH_FAQS = [
  {
    question: 'Is this an exact time of death?',
    answer:
      'No. Post-mortem interval estimates from body cooling are imprecise. Many scenes violate the assumptions of a single linear rate. This tool is for education only and must not be used for legal or medical conclusions.',
  },
  {
    question: 'Why show minimum and maximum time?',
    answer:
      'The spread is a simple ±15% teaching band around the linear estimate to remind you that real cases vary with clothing, body size, humidity, and whether the body was moved.',
  },
  {
    question: 'Are my temperatures saved or sent in the link?',
    answer:
      'No. Values stay in your browser for this session. Share actions include only the page URL and a generic summary.',
  },
] as const;