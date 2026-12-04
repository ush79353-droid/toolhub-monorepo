import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AR43_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-43', label: 'What is a 4:3 aspect ratio?' },
  {
    id: 'how-to-calculate',
    label: 'How do I calculate a 4:3 aspect ratio?',
  },
  { id: 'related-tools', label: 'Other related tools' },
  { id: 'aspect-43-faq', label: 'FAQs' },
];

export const AR43_FAQS: readonly FAQItem[] = [
  {
    question: 'Is 4:3 aspect ratio a traditional TV display standard?',
    answer:
      'Yes. 4:3 was the traditional television and CRT monitor format (sometimes called fullscreen). Most modern TVs and online video use 16:9 widescreen instead, but 4:3 remains common for older footage, some cameras, presentations, and archival media.',
  },
  {
    question: 'How do I calculate the 4:3 aspect ratio if I know the width?',
    answer:
      'Multiply the width by 3, then divide by 4: Height = Width × 3/4. Example: width 1600 → 1600 × 3/4 = 1200 → 1600 × 1200.',
  },
  {
    question: 'What is the difference between 4:3 and 16:9?',
    answer:
      '4:3 ≈ 1.3333 (taller relative frame). 16:9 ≈ 1.7778 (wider widescreen). At the same width, 4:3 has more vertical height than 16:9.',
  },
  {
    question: 'Can I use centimeters or inches?',
    answer:
      'Yes. Choose px, cm, mm, in, or m. Changing units converts the physical size (pixels use the CSS reference of 96 px per inch).',
  },
];
