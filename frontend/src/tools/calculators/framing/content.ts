import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FRAMING_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Many Studs Do I Need?' },
  { id: 'formula', label: 'Stud Count Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FRAMING_FAQS = [
  {
    question: 'Why add one extra stud?',
    answer:
      'Dividing wall length by OC spacing counts spans between studs. Adding one closes both ends of the wall.',
  },
  {
    question: 'What waste factor should I use?',
    answer:
      'Omni presets 15% wastage for typical framing projects. Purchase count is ceil(studs × (1 + waste%)).',
  },
] as const;
