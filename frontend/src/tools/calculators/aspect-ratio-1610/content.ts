import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AR1610_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-1610', label: 'What is the 16:10 aspect ratio?' },
  {
    id: 'how-to-calculate',
    label: 'How do I calculate 16:10 aspect ratio?',
  },
  { id: 'related-tools', label: 'Other related tools' },
  { id: 'aspect-1610-faq', label: 'FAQs' },
];

export const AR1610_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I know if my image has 16:10 aspect ratio?',
    answer:
      'Check the width and height, then divide width ÷ height. If the result is 1.6, the image is 16:10. Example: 1920 ÷ 1200 = 1.6. Minor differences can appear after rounding or cropping.',
  },
  {
    question: 'What is the difference between 16:9 and 16:10 aspect ratio?',
    answer:
      '16:9 ≈ 1.7778 (16 ÷ 9). 16:10 = 1.6 exactly (16 ÷ 10). At the same width, 16:9 is relatively wider (shorter height); 16:10 gives more vertical space. Both are common on digital displays.',
  },
  {
    question: 'Does 16:10 simplify to 8:5?',
    answer:
      'Yes. Dividing both parts by 2 gives 8:5. This calculator keeps the standard industry label 16:10 while also showing the simplified 8:5 form.',
  },
  {
    question: 'Can I enter centimeters, inches, or pixels?',
    answer:
      'Yes. Choose px, cm, mm, in, or m. Changing units converts the physical size (pixels use the CSS reference of 96 px per inch).',
  },
];
