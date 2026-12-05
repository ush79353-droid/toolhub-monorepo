import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SCREEN_RATIO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'what-is-screen-ratio',
    label: 'What is screen ratio? Screen aspect ratio',
  },
  {
    id: 'how-to-calculate',
    label: 'How to calculate the screen ratio?',
  },
  {
    id: 'related-tools',
    label: 'Related screen ratio calculators',
  },
  { id: 'screen-ratio-faq', label: 'FAQs' },
];

export const SCREEN_RATIO_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the iPhone screen ratio?',
    answer:
      'iPhone aspect ratios vary by model and generation and are often taller than classic TV formats (for example near 19.5:9 on many modern phones). Check the exact width and height for your device, then divide width ÷ height—or enter those dimensions here—to get the precise ratio.',
  },
  {
    question: 'How do I find the screen ratio of my screen?',
    answer:
      '1) Note width and height in the same unit. 2) Divide width by height. 3) Simplify with the GCD when dimensions are integers, and compare with common formats such as 16:9 or 4:3. This calculator performs those steps automatically.',
  },
  {
    question: 'What is screen size?',
    answer:
      'Screen size usually means the diagonal measurement (for example 15.6 inches). That is separate from resolution (pixel count), physical width/height, and aspect ratio (width:height proportion).',
  },
  {
    question: 'Can screen ratio be negative?',
    answer:
      'No. Valid screen width and height are positive, so width ÷ height is positive. Zero height is invalid and would cause division by zero.',
  },
];
